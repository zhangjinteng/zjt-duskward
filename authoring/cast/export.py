"""Export a topology-preserving edit into an isolated, content-addressed patch."""
from workshop import (ROOT, OUT, SOURCE, SOURCES, KINDS, original, to_game, raw, palette,
                      require, bpy, np, json, sys, Path, re, hashlib)
import argparse
import gzip
from tempfile import TemporaryDirectory

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from sculpt import positions


def collect(mesh, kind, obj):
    source, faces, skin = original(kind)
    verts = source.copy()
    require(obj["source_sha256"] == SOURCES[kind + ".mesh"]["decoded"], "Stale mesh " + kind)
    require((len(mesh.vertices), len(mesh.polygons), len(mesh.loops)) ==
            (len(verts), len(faces), faces.size), "Topology changed " + kind)
    order = np.empty(faces.size, np.int32)
    mesh.loops.foreach_get("vertex_index", order)
    require(np.array_equal(order, faces.ravel()), "Indices changed " + kind)
    sections = np.empty(len(verts), np.int32)
    mesh.attributes["DW.section"].data.foreach_get("value", sections)
    if kind != "armor":
        require(np.array_equal(sections, source[:, 16]), "Section assignments changed")
    co = positions(obj)
    verts[:, :3] = to_game(co)
    edited = np.any(source[:, :3] != verts[:, :3], axis=1)
    if edited.any():
        touched = np.unique(faces[edited[faces].any(axis=1)])
        normals = np.empty_like(co)
        # A key changes the visible mix without mutating the Basis mesh.
        mixed = mesh.copy()
        try:
            mixed.vertices.foreach_set('co', co.ravel())
            mixed.update()
            mixed.vertices.foreach_get("normal", normals.ravel())
        finally:
            bpy.data.meshes.remove(mixed)
        verts[touched, 3:6] = to_game(normals[touched])
    uv = np.empty((order.size, 2), np.float32)
    mesh.uv_layers["GameUV"].data.foreach_get("uv", uv.ravel())
    if kind != "armor":
        uv[:, 1] = 1 - uv[:, 1]
    revised = source[:, 6:8].copy()
    revised[order] = uv
    require(np.allclose(revised[order], uv, rtol=0, atol=2e-7), "Split UV seams require new vertices")
    changed = np.abs(revised - verts[:, 6:8]) > 2e-7
    verts[:, 6:8][changed] = revised[changed]
    require(np.isfinite(verts).all(), "Invalid vertex data")

    names = {g.index: int(g.name[1:]) for g in obj.vertex_groups if re.fullmatch(r'J\d{3}', g.name)}
    joints, weights = palette(source, skin)
    palette_size = int(joints.max()) + 1
    extra = None if skin is None else skin.copy()
    reweighted = 0
    for v in mesh.vertices:
        i = v.index
        prev = {}
        for j, w in zip(joints[i], weights[i]):
            if w > 0:
                prev[j] = prev.get(j, 0.) + float(w)
        curr = {names[g.group]: g.weight for g in v.groups if g.group in names and g.weight > 0}
        if prev.keys() == curr.keys() and all(abs(prev[j] - curr[j]) < 1e-7 for j in prev):
            continue
        cap = 8 if skin is not None and i < len(skin) else 4
        limit = {"boss": 94, "hammer": 94, "hero": 161 if cap == 8 else 69,
                 "armor": palette_size}[kind]
        require(0 < len(curr) <= cap and max(curr) < limit and abs(sum(curr.values()) - 1) < 2e-5,
                f"Unnormalized or unsupported weights on {kind} vertex {i}")
        if kind == "hero" and cap == 4:
            require(False, "Weapon backup sockets are edited in the attachment table")
        reweighted += 1
        verts[i, 8:16] = 0
        if cap == 8:
            extra[i] = 0
        for k, (joint, weight) in enumerate(sorted(curr.items(), key=lambda p: -p[1])):
            buf = verts[i, 8:16] if k < 4 else extra[i]
            buf[k % 4], buf[k % 4 + 4] = joint, weight
    print(f"{kind}: {len(verts)} vertices, {len(faces)} triangles, {edited.sum()} moved, "
          f"{changed.any(axis=1).sum()} UV edits, {reweighted} weight edits")
    name = kind + '.mesh'
    header = raw(name)[:8] if kind == 'armor' else b''
    return {name: header + verts.tobytes() + faces.tobytes(),
            **({'skin.bin': extra.tobytes()} if extra is not None else {})}


def write_patch(dest, buffers, check):
    manifest = {}
    for name, data in buffers.items():
        record = SOURCES[name]
        path = record['path']
        if data == raw(name):
            # Keep the exact original compression, including any DWG1 framing.
            payload = (ROOT / "public/play" / (record['hash'] + path)).read_bytes()
        else:
            require(not check, "Round-trip mismatch " + name)
            payload = gzip.compress(data, compresslevel=9, mtime=0)
        key = hashlib.sha256(payload).hexdigest()[:16]
        target = dest / 'play' / (key + path)
        target.parent.mkdir(exist_ok=True, parents=True)
        target.write_bytes(payload)
        manifest[path] = [key, len(payload)]
        if check:
            require(manifest[path] == [record["hash"], record["size"]], path)
    (dest / "files.json").write_text(json.dumps(manifest, indent=2) + '\n')


def run():
    parser = argparse.ArgumentParser()
    parser.add_argument("--source", type=Path, default=OUT / "base.blend")
    parser.add_argument("--output", type=Path, default=OUT / "patch")
    parser.add_argument("--check", action="store_true")
    parser.add_argument("--probe", action="store_true")
    args = parser.parse_args()
    require(args.output.resolve().is_relative_to((ROOT / 'authoring/output').resolve()), "Output must be in authoring/output/")
    bpy.ops.wm.open_mainfile(filepath=str(args.source.resolve()), load_ui=False, use_scripts=False)
    objects = {o.get('cast_kind'): o for o in bpy.data.objects if o.type == 'MESH' and 'cast_kind' in o}
    require(set(objects) == set(KINDS), "Missing or unexpected cast members")
    require(all(image.packed_file for image in bpy.data.images if image.source == 'FILE'), "Texture not packed")
    buffers = {}
    for kind, obj in objects.items():
        buffers.update(collect(obj.data, kind, obj))
    write_patch(args.output, buffers, args.check)
    if args.probe:
        obj = objects["hero"]
        obj.data.vertices[0].co.x += 0.015
        obj.data.update()
        edited = collect(obj.data, "hero", obj)
        require(edited["hero.mesh"] != buffers["hero.mesh"], "Position edit lost")
        with TemporaryDirectory() as tmp:
            dest = Path(tmp)
            write_patch(dest, edited, False)
            file = next(dest.rglob("hero.mesh.pack"))
            require(gzip.decompress(file.read_bytes()) == edited["hero.mesh"], "Modified pack invalid")
        print("Vertex edit round-trip OK")
        # No save on this path. The artist's file stays intact.


if __name__ == '__main__':
    run()
