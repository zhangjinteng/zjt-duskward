"""Sample the Blender dependency graph, including IK. Never write into public/."""
import argparse
import hashlib
import json
from pathlib import Path
import sys

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from rig import CAST, CHAINS, OUT, TRACKS, Layout, check, read_group, sample_times
from transforms import C


def mesh_error(obj, layout, frame):
    """Independent CPU linear skinning on all vertices, including hidden props."""
    kind = obj['cast_kind']
    count = len(obj.data.vertices)
    source = np.fromfile(CAST/'input'/(kind+'.mesh'), '<f4', 17*count).reshape(count, 17)
    joints = source[:, 8:12].astype(int)
    weights = source[:, 12:16]
    if kind == 'hero':
        skin = np.fromfile(CAST/'input/skin.bin', '<f4').reshape(-1, 8)
        n = len(skin)
        joints = np.pad(joints, ((0,0),(0,4)))
        weights = np.pad(weights, ((0,0),(0,4)))
        joints[:n, 4:] = skin[:, :4]
        joints[:n] += layout.count + len(layout.rig['sockets'])
        weights[:n, 4:] = skin[:, 4:]
        if obj.get('preview_weapon') == 'stowed':
            props = source[n:,16] < 9
            joints[n:,0][props] = source[n:,9][props]
    expected = np.zeros((count,3))
    pos = np.column_stack((source[:,:3], np.ones(count)))
    for index, weight in zip(joints.T, weights.T):
        transformed = (frame[index] @ pos[...,None])[...,0]
        expected += weight[:,None] * transformed
    evaluated = obj.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
    check(len(evaluated.vertices) == count, 'Remove additional mesh modifiers before auditing')
    actual = np.empty(3*count, dtype=np.float32)
    evaluated.vertices.foreach_get('co', actual)
    error = float(np.max(np.linalg.norm(actual.reshape(-1,3) - expected @ C[:3,:3].T,axis=-1)))
    check(error < .0015, f'{kind} vertex drift {error}')
    return error


def verify_ik(arm, scene):
    """Activate all four chains independently and confirm FK is restored."""
    from mathutils import Vector
    worst = 0.
    for side in ['_l','_r']:
        for first, mid, end in CHAINS:
            scene.frame_set(1)
            tip = arm.pose.bones[end+side]
            target = arm.pose.bones['CTRL.'+end+side]
            base = arm.pose.bones[first+side]
            ik = arm.pose.bones[mid+side].constraints['IK '+end+side]
            saved = target.matrix_basis.copy()
            start = tip.head.copy()
            desired = start.lerp(base.head,.3) + Vector((0,.05,.08))
            matrix = target.matrix.copy()
            matrix.translation = desired
            target.matrix = matrix
            ik.influence = 1.
            bpy.context.view_layer.update()
            error = (tip.head-desired).length
            check((tip.head-start).length>.001 and error<.002, f'{target.name} IK failed ({error})')
            worst = max(worst, error)
            ik.influence = 0.
            target.matrix_basis = saved
            scene.frame_set(1)
            check((tip.head-start).length<.0001, 'FK did not restore')
    return worst


def check_correctives(layout, palette, baseline):
    """An edited primary can move its preview shell but a direct shell
    edit cannot be serialized by the sampled-pose format."""
    if layout.skin_count == layout.count:
        return
    derived = slice(layout.count,layout.skin_count)
    parents = layout.parent[derived]
    def local(m):
        return np.linalg.inv(m[:, :layout.count])[:, parents] @ m[:, derived]
    drift = np.max(np.abs(local(palette)-local(baseline)))
    check(drift < 5e-5,'Edit FK controls, not derived DEF or socket channels')


def export(args):
    metadata = json.loads((TRACKS/'index.json').read_text())
    bpy.ops.wm.open_mainfile(filepath=str(args.source.resolve()), use_scripts=False)
    scene = bpy.context.scene
    check(scene.render.fps/scene.render.fps_base == 60, 'Keep the 60 fps authoring time base')
    arms = {o['motion_kind']:o for o in scene.objects if o.get('motion_kind')}
    check(arms, 'No DW armatures')
    layouts = {kind:Layout(arm,metadata['rigs'][kind]) for kind,arm in arms.items()}
    models = {o['cast_kind']:o for o in scene.objects if o.get('cast_kind')}
    for obj in models.values():
        obj.hide_set(True)
        for mod in obj.modifiers:
            if mod.type == 'MASK':
                mod.show_viewport = False
    actions = {}
    for action in bpy.data.actions:
        label = action.get('source_take')
        if label:
            check(label not in actions, 'Duplicate source take ' + label + ' (remove unused copies)')
            actions[label] = action
    check(actions, 'No source actions')
    report = dict(clips=0, samples=0, changedFloats=0, maxPoseError=0., maxVertexError=0., meshes=0)
    written = {}
    for group in metadata['groups']:
        kind = group['kind']
        stem = group['id'] + '/'
        if not any(k.startswith(stem) for k in actions):
            continue
        arm, layout = arms[kind], layouts[kind]
        parts = [models[name] for name in (['hero'] if kind=='hero' else ['boss','hammer'])]
        data = np.fromfile(TRACKS/(group['id']+'.f32'), '<f4')
        for take, raw, skin in read_group(TRACKS, group, layout.rig):
            action = actions.pop(stem + take['name'], None)
            if not action:
                continue
            check(action['source_sha256'] == group['source'], 'Stale action ' + action.name)
            arm.animation_data_create().action = action
            baseline = layout.palette(layout.reconstruct(layout.channels(raw,skin)))
            poses = [arm.pose.bones[name] for name in layout.names]
            times = sample_times(take)
            world = np.empty_like(baseline)
            for i,time in enumerate(times):
                inspect = args.verify and i in [0,len(raw)//2,len(raw)-1]
                if inspect:
                    for obj in parts:
                        obj.hide_set(False)
                scene.frame_set(int(time), subframe=float(time)-int(time))
                world[i] = [list(map(tuple,b.matrix)) for b in poses]
                if inspect:
                    for obj in parts:
                        error = mesh_error(obj,layout,skin[i])
                        report['maxVertexError'] = max(report['maxVertexError'],error)
                        report['meshes'] += 1
                        obj.hide_set(True)
            palette = layout.palette(world)
            error = float(np.max(np.abs(palette - baseline)))
            report['maxPoseError'] = max(report['maxPoseError'],error)
            check(np.isfinite(palette).all(), 'Non-finite pose ' + action.name)
            check_correctives(layout, palette, baseline)
            edited = layout.encode(palette, raw, baseline if not args.exact else None)
            count = int(np.count_nonzero(edited.view('<u4') != raw.view('<u4')))
            if args.verify:
                check(error<1.2e-5 and not count, f'{action.name} Blender drift {error}, changed {count}')
            offset = take['offset']
            data[offset:offset+edited.size] = edited.ravel()
            report['changedFloats'] += count
            report['clips'] += 1
            report['samples'] += len(times)
        if not args.verify:
            args.output.mkdir(parents=True,exist_ok=True)
            data.tofile(args.output/(group['id']+'.f32'))
            written[group['id']] = dict(source=group['source'], edited=hashlib.sha256(data).hexdigest())
    check(not actions, f'Unrecognized sources {list(actions)}')
    if args.verify:
        report['ik'] = {kind:verify_ik(arm,scene) for kind,arm in arms.items()}
        (OUT/'blender-audit.json').write_text(json.dumps(report,indent=2)+'\n')
    else:
        (args.output/'edits.json').write_text(json.dumps(written,indent=2)+'\n')
    print(report)


if __name__=='__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source',type=Path,default=OUT/'rig.blend')
    parser.add_argument('--output',type=Path,default=OUT/'edits')
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument('--verify',action='store_true',help='Require all samples unchanged and compare vertices')
    mode.add_argument('--exact',action='store_true',help='Bake even numerical differences below 1.2e-5')
    export(parser.parse_args())
