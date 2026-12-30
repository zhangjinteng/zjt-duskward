"""Reversible static shape layers for cast meshes and imported GLB projects."""
import argparse
from hashlib import sha256
import json
from pathlib import Path

import bpy
import numpy as np

from runtime_sources import cast_sources, verify_sources

OUT = Path(__file__).resolve().parent / 'output'
FORMAT = 'duskward-sculpt-v1'


def require(ok, message):
    if not ok:
        raise ValueError(message)


def xyz(points):
    values = np.empty((len(points), 3), '<f4')
    points.foreach_get('co', values.ravel())
    require(np.isfinite(values).all(), 'Invalid shape coordinates')
    return values


def fingerprint(mesh):
    """Bind the edit to vertex order, rest positions and source triangle order."""
    ids = np.empty(len(mesh.loops), '<i4')
    mesh.loops.foreach_get('vertex_index', ids)
    require(len(mesh.polygons)*3 == len(ids), 'Only triangles supported')
    return sha256(ids.tobytes()+xyz(mesh.vertices).tobytes()).hexdigest()


def layers(obj):
    keys = obj.data.shape_keys
    require(keys and keys.use_relative and not keys.animation_data, 'Use static relative shape keys')
    require(not obj.show_only_shape_key, 'Unpin the active key to export the visible mix')
    basis, *rows = keys.key_blocks
    require(basis.name == 'Basis' and np.array_equal(xyz(basis.data), xyz(obj.data.vertices)),
            'Mesh and Basis must agree')
    for row in rows:
        require(row.relative_key == basis and not row.vertex_group,
                'Keep layers relative to Basis, without a vertex group mask')
    return rows


def positions(obj):
    """Ask Blender for only the shape mix in bind space, before any Mask or rig."""
    if 'DW_basis' in obj:
        require(obj['DW_basis'] == fingerprint(obj.data), 'Changed base mesh or topology')
    if not obj.data.shape_keys:
        require('DW_basis' not in obj, 'Missing shape keys')
        return xyz(obj.data.vertices)
    layers(obj)
    previous = obj.active_shape_key_index
    temp = obj.shape_key_add(name='DW.export', from_mix=True)
    try:
        return xyz(temp.data)
    finally:
        obj.shape_key_remove(temp)
        obj.active_shape_key_index = previous


def open_blend(path):
    result = bpy.ops.wm.open_mainfile(filepath=str(path.resolve()), load_ui=False, use_scripts=False)
    require(result == {'FINISHED'}, 'Unable to open project')


def meshes():
    result = {o.name: o for o in bpy.context.scene.objects if o.type == 'MESH'}
    require(result and all(o.data.users == 1 for o in result.values()), 'Expected independent meshes')
    return result


def origin(asset):
    if asset == 'cast':
        records = cast_sources()
        return OUT/'cast/base.blend', {value['path']: value['decoded'] for value in records.values()}
    records = json.loads((OUT/'glb/sources/index.json').read_text())
    item = next((row for row in records if row['name'] == asset), None)
    require(item, 'Unknown asset')
    verify_sources({item['path']: item['packedSha256']})
    return OUT/'glb/projects'/(asset+'.blend'), {item['path']: item['sha256']}


def prepare(asset, snapshot=None):
    path, sources = origin(asset)
    if snapshot is not None:
        require(snapshot['format'] == FORMAT and snapshot['sources'] == sources,
                'Stale source or wrong snapshot format')
    open_blend(path)
    scene = bpy.context.scene
    if asset == 'cast':
        require(all(o.get('source_sha256') == sources['/assets/' +
                    ('morrow/' if o['cast_kind'] == 'armor' else 'cast/') + o['cast_kind'] + '.mesh.pack']
                    for o in meshes().values()), 'Stale cast project')
    else:
        require(scene.get('DW_sha256') == next(iter(sources.values())), 'Stale GLB project')
    scene['DW_sculpt'] = asset
    scene['DW_sources'] = json.dumps(sources, sort_keys=True)
    for name, obj in meshes().items():
        mesh = obj.data
        require(not mesh.shape_keys, 'Start from a clean reference project')
        obj['DW_basis'] = fingerprint(mesh)
        obj.shape_key_add(name='Basis', from_mix=False).lock_shape = True
        if snapshot is None:
            key = obj.shape_key_add(name='Sculpt', from_mix=False)
            key.value = 1
        else:
            record = snapshot['objects'][name]
            require(record['basis'] == obj['DW_basis'], 'Different bind mesh or vertex ordering')
            for row in record['layers']:
                key = obj.shape_key_add(name=row['name'], from_mix=False)
                key.slider_min, key.slider_max = row['min'], row['max']
                key.value, key.mute, key.lock_shape = row['value'], row['mute'], row['lock']
                coords = xyz(mesh.vertices)
                last = -1
                for i, x, y, z in row['points']:
                    require(type(i) is int and last < i < len(coords), 'Invalid or duplicate vertex')
                    coords[i] = x, y, z
                    last = i
                require(np.isfinite(coords).all(), 'Invalid vertex')
                key.data.foreach_set('co', coords.ravel())
        obj.active_shape_key_index = 1
    if snapshot is not None:
        require(capture() == snapshot, 'Inexact reconstruction, check object names and Blender limits')


def capture():
    """Store sparse absolute float32 points. Deltas can lose bits on subtraction."""
    scene = bpy.context.scene
    asset = scene['DW_sculpt']
    _, sources = origin(asset)
    require(json.loads(scene['DW_sources']) == sources, 'Stale project')
    records = {}
    for name, obj in meshes().items():
        positions(obj)
        basis = xyz(obj.data.vertices)
        rows = []
        for key in layers(obj):
            values = xyz(key.data)
            moved = np.flatnonzero(np.any(values != basis, axis=1))
            rows.append(dict(name=key.name, value=key.value, mute=key.mute, lock=key.lock_shape,
                             min=key.slider_min, max=key.slider_max,
                             points=[[int(i), *values[i].tolist()] for i in moved]))
        require(rows, 'Keep at least one shape layer')
        records[name] = dict(basis=obj['DW_basis'], layers=rows)
    return dict(format=FORMAT, asset=asset, sources=sources, objects=records)


def save(path):
    require(path.suffix == '.blend' and not path.exists(), 'Choose a new .blend path')
    path.parent.mkdir(parents=True, exist_ok=True)
    result = bpy.ops.wm.save_as_mainfile(filepath=str(path.resolve()), compress=True, relative_remap=False)
    require(result == {'FINISHED'}, 'Save failed')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('command', choices=['prepare', 'snapshot', 'restore'])
    parser.add_argument('input', help='cast, GLB name, all, edited .blend, or snapshot JSON')
    parser.add_argument('output', type=Path, help='New file, never overwritten')
    args = parser.parse_args()
    if args.command == 'prepare' and args.input == 'all':
        models = json.loads((OUT/'glb/sources/index.json').read_text())
        args.output.mkdir(parents=True, exist_ok=False)
        for asset in ['cast', *(item['name'] for item in models)]:
            prepare(asset)
            path = args.output/(asset+'.blend')
            save(path)
            open_blend(path)
            records = capture()['objects']
            require(all(all(not key['points'] for key in obj['layers']) for obj in records.values()),
                    'Changed baseline for '+asset)
        print('Verified original shapes in', len(models)+1, 'saved projects')
    elif args.command == 'snapshot':
        require(args.output.suffix == '.json', 'Expected a .json output')
        open_blend(Path(args.input))
        record = capture()
        # Reject a removed mesh, altered Basis or unsupported key before saving.
        prepare(record['asset'], record)
        args.output.parent.mkdir(parents=True, exist_ok=True)
        with args.output.open('x', encoding='utf8') as f:
            json.dump(record, f, ensure_ascii=False, allow_nan=False, indent=2)
            f.write('\n')
    else:
        if args.command == 'restore':
            record = json.loads(Path(args.input).read_text())
            prepare(record['asset'], record)
        else:
            prepare(args.input)
        save(args.output)
    print('Saved', args.output)


if __name__ == '__main__':
    main()
