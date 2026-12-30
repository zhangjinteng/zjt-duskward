"""Sampled linear skinning, game palette <-> Blender local channels.

Game quaternions are xyzw. Blender channels are location, wxyz, scale. Source
centres are the pivots transformed by the palette, not joint translations.
"""
import hashlib
import numpy as np

C = np.array(((1., 0., 0., 0.), (0., 0., -1., 0.), (0., 1., 0., 0.), (0., 0., 0., 1.)))
IDENTITY = np.eye(4)


def check(value, message):
    if not value:
        raise ValueError(message)


def read_group(root, group, rig):
    def read(ext, key):
        file = root / (group['id'] + ext)
        data = np.memmap(file, '<f4', 'r')
        check(hashlib.sha256(data).hexdigest() == group[key], f'Unexpected data in {file}')
        return data
    src = read('.f32', 'decoded')
    skin = read('.skin', 'skin').reshape(group['total'], group['bones'], 3, 4)
    for take in group['clips']:
        n, start, pos = take['frames'] + 1, take['start'], take['offset']
        stride = rig['stride']
        raw = src[pos:pos+n*stride].reshape(n, stride)
        yield take, raw, skin[start:start+n]


def decompose(matrix):
    """Vectorised decomposition. Largest component avoids singularities at pi."""
    scale = np.linalg.norm(matrix[..., :3, :3], axis=-2)
    check(scale.min() > 1.e-7, 'Collapsed bone scale')
    r = matrix[..., :3, :3] / scale[..., None, :]
    # Smallest turns near 0 and 180 degrees need a stable quaternion sign.
    x, y, z = r[..., 0, 0], r[..., 1, 1], r[..., 2, 2]
    i, j, k = r[..., 2, 1] - r[..., 1, 2], r[..., 0, 2] - r[..., 2, 0], r[..., 1, 0] - r[..., 0, 1]
    a, b, c = r[..., 0, 1] + r[..., 1, 0], r[..., 2, 0] + r[..., 0, 2], r[..., 2, 1] + r[..., 1, 2]
    rows = [(1+x+y+z, i, j, k), (i, 1+x-y-z, a, b), (j, a, 1-x+y-z, c), (k, b, c, 1-x-y+z)]
    best = np.argmax([row[n] for n, row in enumerate(rows)], axis=0)
    quat = np.empty((*best.shape, 4))
    for n, row in enumerate(rows):
        mask = best == n
        for v, values in enumerate(row):
            quat[..., v][mask] = values[mask]
    quat /= np.linalg.norm(quat, axis=-1, keepdims=True)
    dots = np.sum(quat[1:] * quat[:-1], axis=-1)
    quat[1:] *= np.cumprod(np.where(dots < 0., -1., 1.), axis=0)[..., None]
    return np.concatenate([matrix[..., :3, 3], quat, scale], axis=-1)


def compose(channels):
    w, x, y, z = np.moveaxis(channels[..., 3:7], -1, 0)
    matrix = np.zeros((*w.shape, 4, 4))
    matrix[..., :3, 3] = channels[..., :3]
    matrix[..., 3, 3] = 1.
    for i, row in enumerate(((1-2*(y*y+z*z), 2*(x*y-z*w), 2*(x*z+y*w)),
                             (2*(x*y+z*w), 1-2*(x*x+z*z), 2*(y*z-x*w)),
                             (2*(x*z-y*w), 2*(y*z+x*w), 1-2*(x*x+y*y)))):
        matrix[..., i, :3] = np.stack(row, axis=-1) * channels[..., 7:10]
    return matrix


def sample_times(take):
    return np.linspace(1., 1. + take['seconds']*60., take['frames']+1, dtype=np.float32)


class Layout:
    """Rest transforms come from the actual Blender edit bones, including roll."""

    def __init__(self, arm, rig):
        self.rig = rig
        self.count = rig['count']
        self.centers = np.array(rig['centers'], np.float32).reshape(-1, 3)
        self.names = [j['name'] for j in rig['joints']]
        self.names += ['Socket.' + str(i) for i in range(len(rig['sockets']))]
        self.names += ['DEF.' + j[0] for j in rig.get('shell', {}).get('bones', [])]
        self.skin_count = len(self.names)
        self.names += ['FX.' + key for key in rig['keys']]
        bones = [arm.data.bones[name] for name in self.names]
        self.rest = np.array([b.matrix_local for b in bones])
        self.inverse = np.linalg.inv(self.rest)
        self.parent = np.array([self.names.index(b.parent.name) if b.parent else -1 for b in bones])
        self.order = sorted(range(len(bones)), key=lambda i: len(bones[i].parent_recursive))
        self.relative = self.rest.copy()
        for i, p in enumerate(self.parent):
            if p >= 0:
                self.relative[i] = self.inverse[p] @ self.rest[i]
        self.pre = np.linalg.inv(self.relative)

    def channels(self, raw, skin):
        world = np.tile(IDENTITY, (len(raw), len(self.names), 1, 1))
        world[:, :self.skin_count, :3] = skin
        # DWP2 samples round each channel separately. Normalize in double
        # precision before deriving local parent-space channels.
        src = raw[:, :self.count*8].reshape(len(raw), self.count, 8).astype(float)
        q = src[..., [3,0,1,2]]
        q /= np.linalg.norm(q, axis=-1, keepdims=True)
        primary = compose(np.concatenate([src[..., 4:7], q, np.repeat(src[..., 7:], 3, axis=-1)], axis=-1))
        primary[..., :3, 3] -= (primary[..., :3, :3] @ self.centers[..., None])[..., 0]
        world[:, :self.count] = primary
        world[:, self.skin_count:, :3, 3] = raw[:, self.count*8:].reshape(len(raw), -1, 3)
        world = (C @ world) @ (C.T @ self.rest)
        # All parents are sampled primary joints. Corrective shell matrices can
        # contain non-uniform scale, so they are leaves, never inverted as TRS.
        parent_world = np.tile(IDENTITY, (len(raw), self.count+1, 1, 1))
        parent_world[:, :self.count] = world[:, :self.count]
        local = self.pre @ (np.linalg.inv(parent_world)[:, self.parent] @ world)
        return decompose(local).astype(np.float32)

    def reconstruct(self, channels):
        x = channels.astype(np.float64)
        x[..., 3:7] /= np.linalg.norm(x[..., 3:7], axis=-1, keepdims=True)
        world = self.relative @ compose(x)
        for i in self.order:
            p = self.parent[i]
            if p >= 0:
                world[:, i] = world[:, p] @ world[:, i]
        return world

    def palette(self, world):
        return (C.T @ world) @ (self.inverse @ C)

    def encode(self, palette, raw, reference):
        """Bake primary joints and named anchors. Keep untouched channels bitwise.

        DWP2 quantizes components independently, including unit quaternions.
        Compare against the same authoring conversion, not ideal game values.
        """
        part = palette[:, :self.count]
        channels = decompose(part)
        scales = channels[..., 7:]
        check(np.max(np.ptp(scales, axis=-1)) < 2e-4, f"Game joints require uniform scale {np.max(np.ptp(scales,axis=-1)):.6g}")
        check(np.max(np.abs(compose(channels) - part)) < 2e-4, 'Cannot encode a shear or mirror')
        q = channels[..., [4, 5, 6, 3]]
        orig = raw[:, :self.count*8].reshape(len(raw), self.count, 8)
        q *= np.where(np.sum(q * orig[..., :4], -1) < 0., -1., 1.)[..., None]
        xyz = (part[..., :3, :3] @ self.centers[..., None])[..., 0] + part[..., :3, 3]
        values = np.concatenate([q, xyz, scales[..., :1]], axis=-1)
        if reference is not None:
            base = reference[:, :self.count]
            ref_channels = decompose(base)
            ref_q = ref_channels[..., [4, 5, 6, 3]]
            ref_q *= np.where(np.sum(ref_q*q,axis=-1)<0., -1., 1.)[..., None]
            ref_xyz = (base[..., :3, :3] @ self.centers[..., None])[..., 0] + base[..., :3, 3]
            ref_data = np.concatenate([ref_q,ref_xyz,ref_channels[...,7:8]],axis=-1)
            unchanged = np.abs(values - ref_data) < 1.2e-5
            # Treat a quaternion as one value: never mix old and new components.
            unchanged[..., :4] = np.all(unchanged[..., :4],axis=-1,keepdims=True)
            values[unchanged] = orig[unchanged]
        markers = palette[:, self.skin_count:, :3, 3].reshape(len(raw), -1)
        if reference is not None:
            unedited = np.abs(markers-reference[:, self.skin_count:, :3, 3].reshape(len(raw),-1)) < 1.2e-5
            markers[unedited] = raw[:, self.count*8:][unedited]
        return np.concatenate([values.reshape(len(raw), -1), markers], axis=-1).astype('<f4')
