"""Exercise FK, automatic IK targets and sparse correction snapshots in Blender."""
import json
from pathlib import Path
from subprocess import run
from tempfile import TemporaryDirectory
from types import SimpleNamespace
from unittest.mock import patch

import bpy
import numpy as np

from layers import baked, capture, catalog, restore, snapshot
from rig import CAST, CHAINS, OUT, TRACKS, build, check, contact_channels, sample_times, setup
from transforms import C, read_group


def verify_library_targets(index):
    # Independent reference: transform wrist and ankle bind heads directly by
    # the game skin matrices, without solving or reading any Blender curves.
    arms = setup(CAST/'base.blend', index['rigs'], index['rigs'], 'blade')
    total = 0
    worst = 0.
    for group in index['groups']:
        arm, layout = arms[group['kind']]
        for take, raw, skin in read_group(TRACKS, group, layout.rig):
            channels = layout.channels(raw, skin)
            offsets = np.ones((len(raw),4), np.float32)
            for name, path, axis, values in contact_channels(arm, layout, channels):
                if not path.endswith('.location'):
                    check(not values.any(), 'IK influence enabled')
                    continue
                offsets[:,axis] = values
                if axis != 2:
                    continue
                target = np.array(arm.data.bones[name].matrix_local)
                actual = offsets @ target[:3].T
                tip = layout.names.index(name.removeprefix('CTRL.'))
                bind = C.T @ layout.rest[tip,:,3]
                expected = (skin[:,tip] @ bind) @ C[:3,:3].T
                error = np.linalg.norm(actual - expected, axis=1).max()
                check(error < .001, f"{group['id']}/{take['name']} {name} IK error {error}")
                total += len(raw)
                worst = max(worst, float(error))
    check(total == 4 * index['summary']['samples'], 'Missing IK targets')
    print('Verified', total, 'controller target samples against game skin matrices, max error', worst)


def verify_targets(index):
    worst = 0.
    total = 0
    scene = bpy.context.scene
    for group in index['groups']:
        for take in group['clips']:
            action = bpy.data.actions.get(group['id'] + '/' + take['name'])
            if not action:
                continue
            arm = bpy.data.objects['DW.' + group['kind']]
            arm.animation_data_create().action = action
            for t in sample_times(take):
                scene.frame_set(int(t), subframe=float(t)-int(t))
                for side in ['_l', '_r']:
                    for _, mid, end in CHAINS:
                        tip = end + side
                        ik = arm.pose.bones[mid+side].constraints['IK ' + tip]
                        check(ik.influence == 0, 'Unexpected active IK')
                        pose = arm.pose.bones
                        error = (pose['CTRL.'+tip].head - pose[tip].head).length
                        worst = max(worst, error)
                        total += 1
    check(total and worst < 1.2e-5, f'IK target drift {worst}')
    print('Verified', total, 'IK targets, max error', worst)


def edit(action, path, axis, index, value):
    curve = action.fcurves.find(path, index=axis)
    curve.keyframe_points[index].co.y += value
    curve.update()


def verify_edit(gid, rig, before, after):
    boundary = rig['count']*8
    joints = [item['name'] for item in rig['joints']]
    positions = (after[:boundary]-before[:boundary]).reshape(-1,8)[:,4:7]
    anchors = (after[boundary:]-before[boundary:]).reshape(-1,3)
    if gid == 'hero':
        root = positions[joints.index('root')]
        check(abs(np.linalg.norm(root)-.01) < 1.2e-5, f'Lost FK translation {root}')
        tip = rig['keys'].index('tip')
        check(abs(np.linalg.norm(anchors[tip])-.03) < 1.2e-5, f'Lost tip edit {anchors[tip]}')
        check(not np.delete(anchors, tip, axis=0).any(), 'Unrelated FX edit')
    else:
        changed = np.any((after[:boundary] != before[:boundary]).reshape(-1,8), axis=1)
        names = {joints[i] for i in np.flatnonzero(changed)}
        parents = {item['name']: item['parent'] for item in rig['joints']}
        def in_arm(joint):
            while joint and joint != 'upperarm_r':
                joint = parents[joint]
            return bool(joint)
        check({'upperarm_r','lowerarm_r','hand_r'} <= names and all(map(in_arm, names)),
              f'Unexpected IK chain {names}')
        check(np.linalg.norm(positions[joints.index('hand_r')]) > .001, 'Fixed wrist')
        check(not anchors.any(), 'IK moved independent FX anchors')


def verify(folder):
    index = catalog()
    # A stale local index and an equally stale snapshot can agree with each
    # other. The current runtime file must independently confirm the hash.
    stale = json.loads((TRACKS/'index.json').read_text())
    group = stale['groups'][0]
    group['source'] = group['source'][:-1] + ('0' if group['source'][-1] != '0' else '1')
    (folder/'index.json').write_text(json.dumps(stale))
    with patch('layers.TRACKS', folder):
        try:
            catalog()
        except ValueError as error:
            check('Stale source' in str(error), str(error))
        else:
            raise AssertionError('Accepted stale local motion index')
    verify_library_targets(index)
    source = folder/'basis.blend'
    labels = ['hero/idle_combat', 'boss/hammer_attack_basic_a']
    args = SimpleNamespace(command='build', source=CAST/'base.blend', output=source,
                           controls=True, weapon='blade', clips=labels)
    build(args, index)
    original = baked(source, folder/'base')
    for group in index['groups']:
        if group['id'] in original:
            check(original[group['id']]['edited'] == group['decoded'], 'FK drift')
    verify_targets(index)
    check(not any(a['tracks'] for a in capture()['actions'].values()), 'Dirty baseline')
    hero, boss = (bpy.data.actions[label] for label in labels)
    edit(hero, 'pose.bones["root"].location', 0, 2, .01)
    edit(hero, 'pose.bones["FX.tip"].location', 1, 2, .03)
    edit(boss, 'pose.bones["CTRL.hand_r"].location', 1, 4, .04)
    edit(boss, 'pose.bones["lowerarm_r"].constraints["IK hand_r"].influence', 0, 4, 1.)
    project, layer, result = folder/'edited.blend', folder/'edit.json', folder/'restored.blend'
    bpy.ops.wm.save_as_mainfile(filepath=str(project), compress=True, relative_remap=False)
    snapshot(project, layer)
    record = json.loads(layer.read_text())
    check([len(r['tracks']) for r in record['actions'].values()] == [2, 2], 'Lost key')
    restore(layer, result)
    check(baked(result, folder/'test') == record['baked'], 'Changed re-export')
    for name, sample in zip(labels, [2, 4]):
        gid, clip = name.split('/')
        group = next(g for g in index['groups'] if g['id']==gid)
        take = next(t for t in group['clips'] if t['name']==clip)
        stride = index['rigs'][group['kind']]['stride']
        i = take['offset']+sample*stride
        raw = np.fromfile(TRACKS/(gid+'.f32'), '<u4')
        actual = np.fromfile(folder/'test'/(gid+'.f32'), '<u4')
        delta = np.flatnonzero(raw != actual)
        check(len(delta) and delta.min() >= i and delta.max() < i+stride, name + ' leaked frames')
        verify_edit(gid, index['rigs'][group['kind']], raw[i:i+stride].view('<f4'),
                    actual[i:i+stride].view('<f4'))
    run(['node', Path(__file__).with_name('pack.mjs'), folder/'test', folder/'patch'], check=True)
    record['actions'][labels[0]]['source'] = 'stale'
    layer.write_text(json.dumps(record))
    try:
        restore(layer, folder/'stale.blend')
    except ValueError as error:
        check('Stale' in str(error) and not (folder/'stale.blend').exists(), str(error))
    else:
        raise AssertionError('Accepted stale source')
    print('Verified four FK, IK, event and influence tracks. No unrelated sample changed.')


if __name__ == '__main__':
    with TemporaryDirectory(dir=OUT) as folder:
        verify(Path(folder))
