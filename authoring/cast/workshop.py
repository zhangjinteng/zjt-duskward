"""Editable cast meshes. Coordinates are Blender (x,-z,y), one unit per metre."""
from pathlib import Path
import hashlib
import json
import struct
import re
import sys
import numpy as np
import bpy
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "authoring/output/cast"
SOURCE = OUT / "input"
INDEX = json.loads((SOURCE / "index.json").read_text())
SOURCES = json.loads((SOURCE / "sources.json").read_text())
KINDS = {"hero": "Hero", "boss": "Ors", "hammer": "Ors • Hammer", "armor": "Morrow • Armor"}


def require(test, error):
    if not test:
        raise ValueError(error)


def raw(name):
    data = (SOURCE / name).read_bytes()
    require(hashlib.sha256(data).hexdigest() == SOURCES[name]["decoded"], f"{name} changed, rerun decode")
    return data


def original(kind):
    data = raw(kind + ".mesh")
    if kind == "armor":
        count, indices = struct.unpack_from("<II", data)
        offset, stride = 8, 16
    else:
        info = INDEX["geometry"][kind]
        count, indices = info["vertices"], info["indices"]
        offset, stride = 0, 17
    verts = np.frombuffer(data, "<f4", count * stride, offset).reshape(count, stride)
    faces = np.frombuffer(data, "<u4", offset=offset + verts.nbytes).reshape(-1, 3)
    require(faces.size == indices and faces.max() < count and np.isfinite(verts).all(), kind)
    skin = np.frombuffer(raw("skin.bin"), "<f4").reshape(-1, 8) if kind == "hero" else None
    return verts, faces, skin


def to_blender(a):
    return np.column_stack((a[:, 0], -a[:, 2], a[:, 1]))


def to_game(a):
    return np.column_stack((a[:, 0], a[:, 2], -a[:, 1]))


def palette(verts, skin):
    joints = np.zeros((len(verts), 8), dtype=int)
    weights = np.zeros_like(joints, dtype=np.float32)
    joints[:, :4], weights[:, :4] = verts[:, 8:12], verts[:, 12:16]
    if skin is not None:
        require(np.isin(verts[:len(skin), 16], [0, 4]).all(), "Unexpected shell layout")
        joints[:len(skin), 4:], weights[:len(skin), 4:] = skin[:, :4], skin[:, 4:]
    require(np.allclose(weights.sum(axis=1), 1., atol=2e-6), "Invalid source weights")
    return joints, weights


def shader(kind, section):
    mat = bpy.data.materials.new(f"{KINDS[kind]} • {section}")
    mat.use_nodes = True
    tree = mat.node_tree
    bsdf = tree.nodes.get("Principled BSDF")
    bsdf.location = (140, 300)
    tree.nodes.get("Material Output").location = (460, 300)
    bsdf.inputs["Metallic"].default_value = .36
    bsdf.inputs["Roughness"].default_value = .42

    def load_map(name, y, data=False):
        tex = tree.nodes.new("ShaderNodeTexImage")
        tex.location = (-700, y)
        tex.image = bpy.data.images.load(str(SOURCE / name), check_existing=True)
        if data:
            tex.image.colorspace_settings.name = "Non-Color"
        if not tex.image.packed_file:
            tex.image.pack()
        return tex.outputs["Color"]

    if kind == "hero":
        if section in (0, 4):
            uv = tree.nodes.new("ShaderNodeUVMap")
            uv.uv_map = "Enamel"
            uv.location = (-940, 300)
            color = load_map("shell-preview.png", 300, True)
            tree.links.new(uv.outputs[0], color.node.inputs["Vector"])
            tree.links.new(color, bsdf.inputs["Base Color"])
            # Preserve the two original data channels as editable embedded images.
            load_map("shell-mask.png", -80, True).node.label = "R • ivory / G • exterior"
        else:
            bsdf.inputs["Base Color"].default_value = (.57, .42, .21, 1.)
            bsdf.inputs["Metallic"].default_value = .84
    elif kind == "armor":
        tree.links.new(load_map("albedo.jpg", 340), bsdf.inputs["Base Color"])
        channels = tree.nodes.new("ShaderNodeSeparateColor")
        channels.location = (-260, 0)
        tree.links.new(load_map("metallic-roughness.jpg", 0, True), channels.inputs[0])
        for channel, slot in [(1, "Roughness"), (2, "Metallic")]:
            tree.links.new(channels.outputs[channel], bsdf.inputs[slot])
    else:
        tree.links.new(load_map(kind + "-albedo.jpg", 340), bsdf.inputs["Base Color"])
        normal = tree.nodes.new("ShaderNodeNormalMap")
        normal.location = (-260, 0)
        tree.links.new(load_map(kind + "-normal.jpg", 0, True), normal.inputs["Color"])
        tree.links.new(normal.outputs[0], bsdf.inputs["Normal"])
    return mat


def masks():
    # Original shader evaluates ivory from R and the lining from 1-G.
    rg = np.frombuffer(raw("shell.bin"), np.uint8).reshape(4096, 2048, 2)
    rgb = np.zeros((4096, 2048, 3), np.uint8)
    rgb[:, :, :2] = rg
    Image.fromarray(rgb).save(SOURCE / "shell-mask.png")
    for c, (base, ivory, lining) in enumerate(zip((.046, .064, .093), (.77, .795, .825), (.023, .032, .048))):
        rgb[:, :, c] = np.clip(255 * lining + rg[:, :, 0] * (ivory - base)
                               + rg[:, :, 1] * (base - lining), 0, 255).round()
    Image.fromarray(rgb).save(SOURCE / "shell-preview.png")


def make(kind):
    verts, faces, skin = original(kind)
    name = KINDS[kind]
    group = bpy.data.collections.new(name)
    bpy.context.scene.collection.children.link(group)
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(to_blender(verts).tolist(), [], faces.tolist(), shade_flat=False)
    mesh.update()
    mesh.normals_split_custom_set_from_vertices(to_blender(verts[:, 3:6]).tolist())
    sections = verts[:, 16].astype(np.int32) if kind != "armor" else np.zeros(len(verts), dtype=np.int32)
    attr = mesh.attributes.new("DW.section", "INT", "POINT")
    attr.data.foreach_set("value", sections)
    require(np.all(sections[faces] == sections[faces[:, 0], None]), "Mixed material section")
    values, slots = np.unique(sections[faces[:, 0]], return_inverse=True)
    for section in values:
        mesh.materials.append(shader(kind, int(section)))
    mesh.polygons.foreach_set("material_index", slots.astype(np.int32))

    def uv_layer(label, uvs):
        uvs = uvs.copy()
        if kind != "armor":
            uvs[:, 1] = 1 - uvs[:, 1]
        layer = mesh.uv_layers.new(name=label, do_init=False)
        layer.data.foreach_set("uv", uvs[faces.ravel()].ravel())

    uv_layer("GameUV", verts[:, 6:8])
    if kind == "hero":
        atlas = verts[:, 6:8].copy()
        atlas[:, 1] = (atlas[:, 1] + (sections > 3)) * .5
        uv_layer("Enamel", atlas)
        mesh.uv_layers.active_index = 0
    obj = bpy.data.objects.new(name, mesh)
    group.objects.link(obj)
    obj["cast_kind"] = kind
    obj["source_sha256"] = SOURCES[kind + ".mesh"]["decoded"]
    joints, weights = palette(verts, skin)
    limit = {"hero": 161, "boss": 94, "hammer": 94, "armor": int(joints.max()) + 1}[kind]
    groups = [obj.vertex_groups.new(name=f"J{i:03}") for i in range(limit)]
    for index, slot in zip(*np.nonzero(weights)):
        groups[joints[index, slot]].add([int(index)], float(weights[index, slot]), 'ADD')
    if kind == "hero":
        visible = obj.vertex_groups.new(name="DW.Body")
        visible.add(np.flatnonzero(np.isin(sections, [0, 4])).tolist(), 1., 'REPLACE')
        modifier = obj.modifiers.new("Body only • disable to edit all weapons", 'MASK')
        modifier.vertex_group = visible.name
    # Mesh coordinates stay in bind space. Separate collections allow solo previews.
    return obj


def save(path):
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=str(path), compress=True, relative_remap=False)


def build():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    masks()
    items = {kind: make(kind) for kind in KINDS}
    bpy.context.view_layer.update()
    for name, obj in items.items():
        obj.hide_set(name != "hero")
    hero = items["hero"]
    hero.select_set(True)
    bpy.context.view_layer.objects.active = hero
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type == 'VIEW_3D':
                view = area.spaces.active
                view.region_3d.view_location = (0., 0., .94)
                view.region_3d.view_distance = 3.2
                view.shading.color_type = 'TEXTURE'
                view.overlay.show_floor = False
    bpy.data.texts.new("README").write("Show individual collections via the Outliner. Enable all props by disabling the hero Mask modifier. GameUV and J### are the round-trip channels. See authoring/cast/README.md before editing.")
    save(OUT / "base.blend")


if __name__ == "__main__" and sys.argv[-1] == "build":
    build()
