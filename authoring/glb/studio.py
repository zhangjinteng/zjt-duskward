"""Create standalone Blender projects and export source-preserving vertex edits."""
from argparse import ArgumentParser
from hashlib import sha256
import json
from math import ceil
from pathlib import Path
import struct
import sys

import bpy
from mathutils import Vector
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'authoring'))
from sculpt import positions as shape_mix
OUT = ROOT / "authoring/output/glb"
SOURCE = OUT / "sources"
PROJECT = OUT / "projects"
FILES = json.loads((ROOT / "src/config/solo-assets.json").read_text())["files"]
FPS = 60
BASELINE = "DW_source_position"


def require(ok, message):
    if not ok:
        raise ValueError(message)


def public_file(key):
    digest, size = FILES[key]
    path = ROOT / "public/play" / (digest + key)
    raw = path.read_bytes()
    require(len(raw) == size and sha256(raw).hexdigest().startswith(digest), key)
    return path


def wardrobe_materials(name):
    """Wardrobe GLBs store slots only. Reconnect the same local map families as the game."""
    presets = json.loads(public_file("/wardrobe/maps/presets.json").read_text())
    faces = {"male-face": "male-face-10-05", "female-face": "female-face-16-02"}
    for mat in bpy.data.materials:
        key = faces.get(mat.name, mat.name)
        if key.endswith("-body"):
            key = presets[name]["body"]
        mat.use_nodes = True
        nodes, links = mat.node_tree.nodes, mat.node_tree.links
        nodes.clear()

        def node(kind, x, y):
            item = nodes.new("ShaderNode" + kind)
            item.location = (x, y)
            return item

        def texture(suffix, y):
            token = key + "-" + suffix
            alias = presets["textureAliases"].get(token, token)
            path = public_file("/wardrobe/maps/" + alias + ".webp")
            img = bpy.data.images.load(str(path), check_existing=True)
            if suffix != "color":
                img.colorspace_settings.name = "Non-Color"
            img.pack()
            tex = node("TexImage", -700, y)
            tex.image = img
            tex.label = alias
            return tex

        shader = node("BsdfPrincipled", -70, 200)
        links.new(shader.outputs[0], node("OutputMaterial", 320, 200).inputs[0])
        color = texture("color", 360)
        links.new(color.outputs["Color"], shader.inputs["Base Color"])
        if key.startswith("hair-"):
            links.new(color.outputs["Alpha"], shader.inputs["Alpha"])
        else:
            normal = node("NormalMap", -330, -340)
            normal.inputs["Strength"].default_value = 0.5 if key.startswith(("male-face", "female-face")) else 0.88
            links.new(texture("normal", -340).outputs["Color"], normal.inputs["Color"])
            links.new(normal.outputs[0], shader.inputs["Normal"])
            orm = node("SeparateColor", -330, 0)
            orm.label = "R AO / G Roughness / B Metalness"
            links.new(texture("orm", 0).outputs["Color"], orm.inputs[0])
            links.new(orm.outputs[1], shader.inputs["Roughness"])
            links.new(orm.outputs[2], shader.inputs["Metallic"])
        nodes.active = color


def vertex_array(mesh):
    data = np.empty((len(mesh.vertices), 3), np.float32)
    mesh.vertices.foreach_get("co", data.ravel())
    return data


def fingerprint(mesh, baseline):
    indices = np.empty(len(mesh.loops), np.int32)
    mesh.loops.foreach_get("vertex_index", indices)
    require(len(indices) == len(mesh.polygons) * 3, "Only triangle meshes supported")
    return sha256(indices.tobytes() + baseline.tobytes()).hexdigest()


def save_project(info, path):
    name = info["name"]
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.preferences.filepaths.save_version = 0
    scene = bpy.context.scene
    scene.render.fps = FPS
    scene.frame_start = 0
    result = bpy.ops.import_scene.gltf(
        filepath=str(SOURCE / (name + ".glb")), import_scene_as_collection=True,
        import_webp_texture=True, import_pack_images=True, disable_bone_shape=True,
        merge_vertices=False, bone_heuristic="BLENDER", loglevel=50,
    )
    require(result == {"FINISHED"}, f"Import failed for {name}")
    if info["joints"]:
        src = Source(info)
        for node in src.doc["nodes"]:
            if "skin" not in node:
                continue
            groups = bpy.data.objects[node["name"]].vertex_groups
            for start, ids, weights, merged in influences(src, node):
                for row, slot in zip(*np.nonzero(merged)):
                    groups[ids[row, slot]].add((start + int(row),), float(weights[row, slot]), "REPLACE")
    scene.name = name
    scene["DW_source"] = info["path"]
    scene["DW_sha256"] = info["sha256"]
    if name.startswith(("male-", "female-")):
        wardrobe_materials(name)
    for img in bpy.data.images:
        if img.packed_file:
            img.filepath_raw = "//textures/" + Path(img.filepath_raw).name
    for action in bpy.data.actions:
        action.use_fake_user = True
    for rig in bpy.data.armatures:
        rig.display_type = "STICK"
    if bpy.data.actions:
        scene.frame_end = ceil(max(a.frame_range[1] for a in bpy.data.actions))
    scene.frame_set(0)
    bpy.ops.object.select_all(action="DESELECT")
    corners = []
    for obj in scene.objects:
        if obj.type != "MESH":
            continue
        mesh = obj.data
        baseline = vertex_array(mesh)
        attr = mesh.attributes.new(BASELINE, "FLOAT_VECTOR", "POINT")
        attr.data.foreach_set("vector", baseline.ravel())
        obj["DW_topology"] = fingerprint(mesh, baseline)
        corners.extend(obj.matrix_world @ Vector(p) for p in obj.bound_box)
    center = (np.max(corners, axis=0) + np.min(corners, axis=0)) / 2
    radius = np.linalg.norm(corners - center, axis=1).max()
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type == "VIEW_3D":
                view = area.spaces.active
                view.region_3d.view_location = center
                view.region_3d.view_distance = radius * 2.5
                view.overlay.show_bones = False
                view.shading.color_type = "TEXTURE" if bpy.data.images else "MATERIAL"
    require(bpy.ops.wm.save_as_mainfile(filepath=str(path), compress=True) == {"FINISHED"}, name)


class Source:
    """Read packed attributes and write edits only to contiguous float POSITION arrays."""
    def __init__(self, info):
        self.raw = (SOURCE / (info["name"] + ".glb")).read_bytes()
        require(sha256(self.raw).hexdigest() == info["sha256"], "Changed source")
        length = struct.unpack_from("<I", self.raw, 12)[0]
        self.doc = json.loads(self.raw[20:20 + length])
        self.bin = bytearray(self.raw[28 + length:])

    def values(self, index):
        acc = self.doc["accessors"][index]
        view = self.doc["bufferViews"][acc["bufferView"]]
        require("byteStride" not in view and "sparse" not in acc, "Unexpected accessor")
        width = {"VEC4": 4, "VEC3": 3, "SCALAR": 1}[acc["type"]]
        dtype = {5121: "u1", 5123: "<u2", 5125: "<u4", 5126: "<f4"}[acc["componentType"]]
        return np.frombuffer(self.bin, dtype=dtype, count=acc["count"] * width,
                             offset=view.get("byteOffset", 0) + acc.get("byteOffset", 0)).reshape(-1, width)

    def patch(self):
        changed = 0
        for node in self.doc["nodes"]:
            if "mesh" not in node:
                continue
            obj = bpy.data.objects[node["name"]]
            mesh = obj.data
            current = shape_mix(obj)
            baseline = np.empty_like(current)
            mesh.attributes[BASELINE].data.foreach_get("vector", baseline.ravel())
            require(obj["DW_topology"] == fingerprint(mesh, baseline), "Topology or source attribute changed")
            require(np.isfinite(current).all(), "Non-finite coordinates")
            # Blender emits one sorted set of *referenced* vertices per primitive.
            # Fit the importer's axis conversion and bind-space transform before
            # moving deltas back into the original buffer. Keep unused vertices.
            primitives = self.doc["meshes"][node["mesh"]]["primitives"]
            groups = [(p["attributes"]["POSITION"], np.unique(self.values(p["indices"]))) for p in primitives]
            xyz = np.vstack([self.values(i)[refs] for i, refs in groups])
            require(xyz.shape == baseline.shape, "Vertex count mismatch")
            homogeneous = np.column_stack((xyz, np.ones(len(xyz))))
            transform, _, rank, _ = np.linalg.lstsq(homogeneous, baseline, rcond=None)
            error = np.linalg.norm(homogeneous @ transform - baseline, axis=1).max()
            require(rank == 4 and error < 0.001, f"Unexpected import transform {error}")
            delta = (current - baseline) @ np.linalg.inv(transform[:3])
            cursor = 0
            for index, refs in groups:
                diff = delta[cursor:cursor + len(refs)]
                cursor += len(refs)
                mask = np.any(diff != 0, axis=1)
                if not mask.any():
                    continue
                changed += int(mask.sum())
                positions = self.values(index)
                positions[refs[mask]] += diff[mask]
                acc = self.doc["accessors"][index]
                acc["min"] = positions.min(axis=0).tolist()
                acc["max"] = positions.max(axis=0).tolist()
        if not changed:
            return self.raw
        header = json.dumps(self.doc, separators=(",", ":"), allow_nan=False).encode()
        header += b" " * (-len(header) % 4)
        return (struct.pack("<4sIIII", b"glTF", 2, 28 + len(header) + len(self.bin), len(header), 0x4E4F534A)
                + header + struct.pack("<II", len(self.bin), 0x004E4942) + self.bin)


def open_project(path, info):
    result = bpy.ops.wm.open_mainfile(filepath=str(path), load_ui=False, use_scripts=False)
    require(result == {"FINISHED"}, path)
    require(bpy.context.scene["DW_sha256"] == info["sha256"], "Wrong project for source")


def influences(src, node):
    # Some lion vertices list the same joint more than once. glTF adds these
    # contributions but Blender imports them with REPLACE. Merge them explicitly.
    cursor = 0
    for primitive in src.doc["meshes"][node["mesh"]]["primitives"]:
        attrs = primitive["attributes"]
        refs = np.unique(src.values(primitive["indices"]))
        ids = src.values(attrs["JOINTS_0"])[refs]
        factors = src.values(attrs["WEIGHTS_0"])[refs]
        if factors.dtype == np.uint8:
            factors = factors.astype(np.float32) / 255
        merged = np.zeros_like(ids, dtype=bool)
        for i in range(1, 4):
            for j in range(i):
                same = (ids[:, i] == ids[:, j]) & (factors[:, i] > 0) & (factors[:, j] > 0)
                factors[same, j] += factors[same, i]
                factors[same, i] = 0
                merged[same, j] = True
        yield cursor, ids, factors, merged
        cursor += len(refs)


def verify_weights(src, node, rig, names):
    obj = bpy.data.objects[node["name"]]
    require(obj.find_armature() == rig and obj.vertex_groups.keys() == names, "Changed binding")
    # Each original vertex has at most four influences. The importer drops zero
    # weights, so compare the (vertex, joint, weight) triples with those removed.
    vertices = obj.data.vertices
    joints = np.zeros((len(vertices), 4), dtype=np.int32)
    weights = np.zeros_like(joints, dtype=np.float32)
    for i, vertex in enumerate(vertices):
        for j, influence in enumerate(vertex.groups):
            joints[i, j] = influence.group
            weights[i, j] = influence.weight
    stop = 0
    for cursor, ids, factors, _ in influences(src, node):
        mask = factors != 0
        stop = cursor + len(ids)
        imported = weights[cursor:stop] != 0
        require(np.array_equal(mask.sum(axis=1), imported.sum(axis=1)), "Missing influence")
        require(np.array_equal(joints[cursor:stop][imported], ids[mask]), "Changed joint indices")
        require(np.allclose(weights[cursor:stop][imported], factors[mask], atol=1e-6), "Changed weights")
    require(stop == len(vertices), "Skin vertex count differs")


def verify(info):
    src = Source(info)
    doc = src.doc
    meshes = [obj for obj in bpy.context.scene.objects if obj.type == "MESH"]
    require(len(meshes) == info["meshes"], "Mesh count mismatch")
    require(src.patch() == src.raw, "Unmodified project differs from source")
    require(len(bpy.data.materials) == len(doc["materials"]), "Material slots changed")
    for img in bpy.data.images:
        require(img.packed_file and img.size[0] > 0, f"Missing texture {img.name}")
    require(len(bpy.data.images) >= len(doc.get("images", [])), "Missing embedded images")
    if info["name"].startswith(("male-", "female-")):
        require(len(bpy.data.images) >= len(doc["materials"]), "Missing maps")
    if info["joints"]:
        rig, = [obj for obj in bpy.context.scene.objects if obj.type == "ARMATURE"]
        skin = doc["skins"][0]
        joints = [doc["nodes"][i]["name"] for i in skin["joints"]]
        missing = set(joints).difference(rig.data.bones.keys())
        require(not missing, f"Missing bones {sorted(missing)[:3]}")
        for n in doc["nodes"]:
            if "skin" in n:
                verify_weights(src, n, rig, joints)
    require(sorted(bpy.data.actions.keys()) == sorted(info["actions"]), "Action names changed")
    for clip in doc.get("animations", []):
        action = bpy.data.actions[clip["name"]]
        times = [doc["accessors"][s["input"]] for s in clip["samplers"]]
        expected = [min(a["min"][0] for a in times), max(a["max"][0] for a in times)]
        require(np.allclose(np.array(action.frame_range) / FPS, expected, atol=1e-5), clip["name"])
        curves = sum(4 if c["target"]["path"] == "rotation" else 3 for c in clip["channels"])
        require(action.use_fake_user and len(action.fcurves) == curves, "Missing curves")
        for curve in action.fcurves:
            require(len(curve.keyframe_points) > 0, "Empty curve")
            rig.path_resolve(curve.data_path)
    return dict(name=info["name"], sha256=info["sha256"], meshes=len(meshes),
                vertices=sum(len(o.data.vertices) for o in meshes),
                triangles=sum(len(o.data.polygons) for o in meshes), textures=len(bpy.data.images),
                joints=info["joints"], bones=sum(len(r.bones) for r in bpy.data.armatures),
                actions=len(bpy.data.actions))


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("command", choices=["build", "verify", "shape", "preview"])
    parser.add_argument("name", nargs="?")
    parser.add_argument("--replace", action="store_true", help="Regenerate the selected .blend projects")
    parser.add_argument("--project", type=Path, help="Edited project for shape or preview")
    args = parser.parse_args()
    records = json.loads((SOURCE / "index.json").read_text())
    if args.name:
        records = [item for item in records if item["name"] == args.name]
    require(records, "Unknown asset")
    PROJECT.mkdir(parents=True, exist_ok=True)
    report = []
    for item in records:
        name = item["name"]
        path = PROJECT / (name + ".blend")
        if args.command == "build":
            if args.replace or not path.exists():
                save_project(item, path)
            continue
        if args.command == "verify":
            open_project(path, item)
            report.append(verify(item))
            print("Verified", name, flush=True)
            continue
        require(args.name and args.project, "Use shape/preview NAME --project INPUT.blend")
        open_project(args.project.resolve(), item)
        dest = OUT / args.command / (name + ".glb")
        dest.parent.mkdir(parents=True, exist_ok=True)
        require(not dest.exists(), f"Move existing export before retrying {dest}")
        if args.command == "shape":
            raw = Source(item).patch()
            with dest.open("xb") as out:
                out.write(raw)
        else:
            result = bpy.ops.export_scene.gltf(filepath=str(dest), export_format="GLB",
                                               export_animations=True, export_animation_mode="ACTIONS",
                                               export_skins=True, export_attributes=False)
            require(result == {"FINISHED"}, "Preview export failed")
        print(dest)
    if report:
        if not args.name:
            (OUT / "report.json").write_text(json.dumps(report, indent=2) + "\n")
        print("Passed", len(report), "projects", {k: sum(r[k] for r in report)
              for k in ("meshes", "vertices", "triangles", "textures", "joints", "actions")})


if __name__ == "__main__":
    main()
