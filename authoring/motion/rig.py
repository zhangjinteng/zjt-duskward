"""Build, audit, and export editable custom Duskward rigs with Blender 4.5."""
import argparse
from copy import copy
from fnmatch import fnmatchcase
import json
from pathlib import Path
import sys

import bpy
import numpy as np
from mathutils import Matrix, Quaternion, Vector

sys.path.insert(0, str(Path(__file__).resolve().parent))
from transforms import C, Layout, check, read_group, sample_times

ROOT = Path(__file__).resolve().parents[2]
CAST = ROOT / 'authoring/output/cast'
OUT = ROOT / 'authoring/output/motion'
TRACKS = OUT / 'tracks'
PREVIEW = ['hero/idle_combat', 'hero/combo_attack_01_01', 'hero/roll_combat_f_0',
           'boss/hammer_attack_basic_a', 'ors-hammerfall/*', 'ors-moves/hammer_ue5_idle',
           'solo-bow_buff/*']
CHAINS = [('upperarm', 'lowerarm', 'hand'), ('thigh', 'calf', 'foot')]
LINEAR = bpy.types.Keyframe.bl_rna.properties['interpolation'].enum_items['LINEAR'].value
CONVERT = Matrix(C.tolist()).to_3x3()


def build_armature(kind, rig):
    data = bpy.data.armatures.new('DW.' + kind)
    arm = bpy.data.objects.new(data.name, data)
    bpy.context.scene.collection.objects.link(arm)
    arm['motion_kind'] = kind
    arm.show_in_front = False
    data.display_type = 'STICK'
    groups = {name: data.collections.new(name) for name in ['FK', 'IK', 'Correctives', 'Sockets', 'Events']}
    bpy.context.view_layer.objects.active = arm
    arm.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT')
    edit = data.edit_bones

    def bone(name, head, group, deform=True, length=.06):
        b = edit.new(name)
        check(b.name == name, 'Duplicate or truncated joint ' + name)
        b.head = CONVERT @ Vector(head)
        b.tail = b.head + Vector((0, length, 0))
        b.use_deform = deform
        groups[group].assign(b)
        return b

    joints = rig['joints']
    for j in joints:
        bone(j['name'], j['head'], 'FK', kind == 'boss' or j['name'] == 'blade')
    for j in joints:
        if j['parent']:
            edit[j['name']].parent = edit[j['parent']]
    for j in joints:
        b = edit[j['name']]
        children = [t for t in b.children if (t.head-b.head).length > .001]
        if children:
            # Prefer the anatomical child over twists and equipment, so a
            # two-joint IK chain always reaches the wrist or ankle.
            preferred = [end + side for side in ['_l','_r'] for chain in CHAINS
                         for start,end in zip(chain,chain[1:]) if b.name == start + side]
            child = next((t for t in children if t.name in preferred), children[0])
            b.tail = child.head
    for i, mount in enumerate(rig['sockets']):
        b = bone('Socket.' + str(i), (0,0,0), 'Sockets')
        b.parent = edit[joints[mount['joint']]['name']]
    if kind == 'hero':
        # Keep the driver's bind rotation. Using just head and tail loses
        # corrective scale axes and skews the shoulders, elbows and knees.
        shell = rig['shell']
        for i, (name, parent, *head) in enumerate(shell['bones']):
            b = bone('DEF.' + name, head, 'Correctives', length=.04)
            x,y,z,w = shell['rotations'][i]
            axes = CONVERT @ Quaternion((w,-y,-z,x)).normalized().to_matrix()
            b.tail = b.head + axes.col[1]*.04
            b.align_roll(axes.col[2])
            b['source_parent'] = parent
            driver = name
            while not edit.get(driver):
                driver, parent, *_ = shell['bones'][parent]
            b.parent = edit[driver]
        for name, point in rig['markers']['nodachi'].items():
            b = bone('Blade.' + name, point, 'Sockets', False)
            b.parent = edit['blade']
    for key in rig['keys']:
        bone('FX.' + key, (0,0,0), 'Events', False)
    for side in ['_l','_r']:
        for _, mid, end in CHAINS:
            target = bone('CTRL.' + end + side, (0,0,0), 'IK', False)
            target.head = edit[end+side].head
            target.tail = target.head + Vector((0,0,.13))
    bpy.ops.object.mode_set(mode='OBJECT')
    for name in ['Correctives','Events','Sockets']:
        groups[name].is_visible = False
    for side in ['_l','_r']:
        for _, mid, end in CHAINS:
            target = 'CTRL.' + end + side
            arm.pose.bones[target].color.palette = 'THEME04'
            con = arm.pose.bones[mid+side].constraints.new('IK')
            con.name = 'IK ' + end + side
            con.target, con.subtarget = arm, target
            con.chain_count, con.use_stretch, con.influence = 2, False, 0.
    arm.select_set(False)
    return arm


def bind_mesh(arm, rig, obj, weapon):
    kind = obj['cast_kind']
    if kind == 'hero':
        # Sections 0 and 4 use the 161-joint skin map. The prop vertices use
        # the *same indices* in a different palette, including stowed mounts.
        shell = rig['shell']
        for i, (name, *_) in enumerate(shell['bones']):
            obj.vertex_groups[f'J{i:03}'].name = 'DEF.' + name
        first = shell['vertices']
        obj["preview_weapon"] = weapon
        prop_ids = list(range(first, len(obj.data.vertices)))
        used = {g.group for v in obj.data.vertices if v.index >= first for g in v.groups}
        for idx in used:
            obj.vertex_groups[idx].remove(prop_ids)
        source = np.fromfile(CAST/'input/hero.mesh', '<f4', 17*len(obj.data.vertices)).reshape(-1,17)
        props = source[first:]
        sections = props[:, 16]
        check(np.all(props[:,12] == 1.), 'Unexpected blended prop joints')
        chosen = {'blade': (1,2,3), 'gun': (5,6,7,8), 'bare': (), 'both': tuple(range(1,13)),
                  'stowed': tuple(range(1,13))}[weapon]
        visible = first + np.flatnonzero(np.isin(sections, chosen))
        if visible.size:
            obj.vertex_groups['DW.Body'].add(visible.tolist(), 1., 'REPLACE')
        slots = props[:,8].copy()
        if weapon == 'stowed':
            slots[sections < 9] = props[sections < 9,9]
        for i in np.unique(slots).astype(int):
            name = rig['joints'][i]['name'] if i < rig['count'] else 'Socket.' + str(i-rig['count'])
            arm.data.bones[name].use_deform = True
            group = obj.vertex_groups.new(name=name)
            group.add((first+np.flatnonzero(slots==i)).tolist(), 1., 'REPLACE')
    else:
        for i, j in enumerate(rig['joints']):
            obj.vertex_groups[f'J{i:03}'].name = j['name']
    obj.parent = arm
    obj.hide_set(False)
    mod = obj.modifiers.new('DW • Linear palette', 'ARMATURE')
    mod.object = arm
    mod.use_deform_preserve_volume = False


def setup(source, kinds, rigs, weapon):
    bpy.ops.wm.open_mainfile(filepath=str(source.resolve()), use_scripts=False)
    scene = bpy.context.scene
    scene.render.fps, scene.render.fps_base = 60, 1.
    scene.frame_start = 1
    models = {o.get('cast_kind'): o for o in scene.objects if o.get('cast_kind')}
    for obj in models.values():
        obj.hide_set(True)
        obj.hide_render = True
    result = {}
    for kind in sorted(kinds):
        arm = build_armature(kind, rigs[kind])
        if len(kinds)>1:
            arm.location.x = -2.5 if kind == 'hero' else 2.5
        for name in (['hero'] if kind == 'hero' else ['boss','hammer']):
            bind_mesh(arm, rigs[kind], models[name], weapon)
            models[name].hide_render = False
        result[kind] = (arm, Layout(arm, rigs[kind]))
    bpy.context.view_layer.update()
    return result


def contact_channels(arm, layout, channels):
    """Place IK handles at each FK wrist and ankle without enabling the solver."""
    world = layout.reconstruct(channels)
    for side in ['_l','_r']:
        for _, mid, end in CHAINS:
            tip = end + side
            target = arm.pose.bones['CTRL.' + tip]
            ik = arm.pose.bones[mid+side].constraints['IK ' + tip]
            check(not target.parent and ik.subtarget == target.name and ik.target == arm,
                  'Changed IK setup: ' + tip)
            # Targets are unparented. Convert FK heads into keyable target-local
            # coordinates using the actual rig rest matrix (including roll).
            inverse = np.linalg.inv(np.array(target.bone.matrix_local))
            positions = inverse @ world[:, layout.names.index(tip), :, 3, None]
            for axis in range(3):
                yield target.name, target.path_from_id('location'), axis, positions[:,axis,0]
            yield target.name, ik.path_from_id('influence'), 0, np.zeros(len(world))


def action_channels(arm, layout, channels, controls):
    for i,name in enumerate(layout.names):
        path = arm.pose.bones[name].path_from_id()
        for prop,start,width in [('location',0,3),('rotation_quaternion',3,4),('scale',7,3)]:
            if i >= layout.skin_count and start:
                continue
            for axis in range(width):
                yield name, path + '.' + prop, axis, channels[:,i,start+axis]
    if controls:
        yield from contact_channels(arm, layout, channels)


def key_action(arm, layout, group, take, channels, controls=False):
    label = group['id'] + '/' + take['name']
    action = bpy.data.actions.new(label)
    action.use_fake_user = True
    action['source_take'] = label
    action['motion_kind'] = group['kind']
    action['source_sha256'] = group['source']
    if controls:
        action['contact_tracks'] = True
    times = sample_times(take)
    points = np.empty((len(times),2), dtype=np.float32)
    points[:,0] = times
    interp = np.full(len(times), LINEAR, dtype=np.int32)
    for name, path, axis, values in action_channels(arm, layout, channels, controls):
        curve = action.fcurves.new(path, index=axis, action_group=name)
        points[:,1] = values
        keys = curve.keyframe_points
        keys.add(len(times))
        keys.foreach_set('co', points.ravel())
        keys.foreach_set('interpolation', interp)
        curve.update()
    action.use_frame_range = True
    action.frame_start, action.frame_end = 1., float(times[-1])
    return action


def audit_take(layout, take, raw, skin):
    channels = layout.channels(raw, skin)
    world = layout.reconstruct(channels)
    baked = layout.palette(world)
    palette_err = float(np.max(np.abs(baked[:, :layout.skin_count, :3] - skin)))
    decoded = layout.encode(baked, raw, None)
    sample_err = float(np.max(np.abs(decoded - raw)))
    check(palette_err < .001 and sample_err < .001,
          f"{take['name']} skin {palette_err} sample {sample_err}")
    return channels, palette_err, sample_err


def save(path, actions, arms):
    ends = []
    for kind, (arm, _) in arms.items():
        first = next(a for a in actions if a['motion_kind']==kind)
        arm.animation_data_create().action = first
        ends.append(first.frame_end)
    scene = bpy.context.scene
    scene.frame_end = int(np.ceil(max(ends)))
    scene.frame_set(1)
    bpy.context.preferences.filepaths.save_version = 0
    path.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.wm.save_as_mainfile(filepath=str(path.resolve()), compress=True, relative_remap=False)


def matches(patterns, group, take):
    name = group['id']+'/'+take['name']
    return any(fnmatchcase(name, p) for p in patterns)


def build(args, catalog):
    rigs = catalog['rigs']
    patterns = args.clips or (['*'] if args.command=='audit' else PREVIEW)
    groups = [g for g in catalog['groups'] if any(matches(patterns,g,c) for c in g['clips'])]
    check(groups, 'No matching takes')
    if args.command == 'build':
        cost = sum(g['bones']*(c['frames']+1) for g in groups for c in g['clips'] if matches(patterns,g,c))
        check(cost <= MAX_BONE_SAMPLES, 'Use library for large selections to split work across files')
    arms = setup(args.source, {g['kind'] for g in groups}, rigs, args.weapon)
    result = dict(packs=len(groups), clips=0, samples=0, maxSkinError=0., maxSampleError=0.)
    actions = []
    for group in groups:
        kind = group['kind']
        arm, layout = arms[kind]
        for take, raw, skin in read_group(TRACKS, group, rigs[kind]):
            if not matches(patterns, group, take):
                continue
            values, skin_error, sample_error = audit_take(layout, take, raw, skin)
            result['clips'] += 1
            result['samples'] += len(raw)
            result['maxSkinError'] = max(skin_error, result['maxSkinError'])
            result['maxSampleError'] = max(sample_error, result['maxSampleError'])
            if args.command=='build':
                actions.append(key_action(arm, layout, group, take, values, args.controls))
    if args.command=='build':
        save(args.output, actions, arms)
    elif not args.clips:
        for key in ['packs','clips','samples']:
            check(result[key] == catalog['summary'][key], 'Partial audit')
        (OUT/'audit.json').write_text(json.dumps(result,indent=2)+'\n')
    print(result)


# One animated bone means up to 10 curves per sample. Keep each document
# below ~3 million keys instead of allocating a multi-gigabyte single action set.
MAX_BONE_SAMPLES = 300000


def library(args, catalog):
    patterns = args.clips or ['*']
    batches = []
    cost = 0
    for group in catalog['groups']:
        for take in group['clips']:
            if not matches(patterns, group, take):
                continue
            weight = group['bones']*(take['frames']+1)
            if not batches or cost+weight > MAX_BONE_SAMPLES:
                batches.append([])
                cost = 0
            batches[-1].append(group['id']+'/'+take['name'])
            cost += weight
    check(batches, 'Empty selection')
    result = {}
    for i, names in enumerate(batches):
        batch = copy(args)
        batch.clips = names
        batch.output = args.output.parent / f'{args.output.stem}.{i+1:03}.blend'
        batch.command = 'build'
        build(batch, catalog)
        result[batch.output.name] = names
    args.output.with_suffix('.library.json').write_text(json.dumps(result,indent=2)+'\n')


if __name__=='__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('command', choices=['audit','build','library'], default='build', nargs='?')
    parser.add_argument('--source', type=Path, default=CAST/'base.blend')
    parser.add_argument('--output', type=Path, default=OUT/'rig.blend')
    parser.add_argument('--clips', nargs='+', help='Space separated pack/take globs')
    parser.add_argument('--weapon', choices=['bare','blade','gun','both','stowed'], default='blade')
    parser.add_argument('--controls', action='store_true', help='Key IK handles to the FK sample positions')
    args = parser.parse_args()
    if args.controls:
        if args.command != 'build':
            parser.error('--controls is for individual build projects only')
        if args.output.exists() or args.output.resolve() == (OUT/'rig.blend').resolve() or args.output.suffix != '.blend':
            parser.error('Specify a new --output FILE.blend for controls')
    catalog = json.loads((TRACKS/'index.json').read_text())
    if args.command == 'library':
        library(args, catalog)
    else:
        build(args, catalog)
