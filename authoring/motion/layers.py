"""Portable linear FK, IK and event edits over immutable sampled actions."""
import argparse
import json
from pathlib import Path
from shutil import copyfileobj
import sys
from tempfile import TemporaryDirectory
from types import SimpleNamespace

import bpy
import numpy as np

from rig import CAST, LINEAR, TRACKS, Layout, action_channels, build, check, read_group, sample_times
from export import export

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from runtime_sources import cast_sources, verify_sources

FORMAT = 'duskward-motion-v1'


def catalog(labels=None):
    index = json.loads((TRACKS/'index.json').read_text())
    groups = {label.split('/', 1)[0] for label in labels} if labels is not None else None
    verify_sources({g['path']: g['source'] for g in index['groups']
                    if groups is None or g['id'] in groups})
    cast_sources()
    return index


def capture():
    """Store sparse keyed values, not sampled world matrices or baked IK results."""
    scene = bpy.context.scene
    arms = {o['motion_kind']: o for o in scene.objects if 'motion_kind' in o}
    check(arms, 'Missing armature')
    hero = next((o for o in scene.objects if o.get('cast_kind') == 'hero'), None)
    pending = {a['source_take']: a for a in bpy.data.actions if 'source_take' in a}
    check(pending and len(pending) == len(bpy.data.actions), 'Unsourced or duplicate action')
    index = catalog(pending)
    layouts = {k: Layout(arm, index['rigs'][k]) for k, arm in arms.items()}
    actions = {}
    for group in index['groups']:
        stem = group['id'] + '/'
        if not any(name.startswith(stem) for name in pending):
            continue
        kind = group['kind']
        layout = layouts[kind]
        for take, raw, skin in read_group(TRACKS, group, layout.rig):
            label = stem + take['name']
            action = pending.pop(label, None)
            if action is None:
                continue
            check(action['source_sha256'] == group['source'] and action['motion_kind'] == kind,
                  'Wrong action source ' + label)
            check(action.get('contact_tracks'), 'Generate with rig.py build --controls')
            curves = {(f.data_path, f.array_index): f for f in action.fcurves}
            check(len(curves) == len(action.fcurves), 'Duplicate channel')
            changes = []
            times = sample_times(take)
            data = np.empty((len(times), 2), np.float32)
            interpolation = np.empty(len(times), np.int32)
            channels = layout.channels(raw, skin)
            for bone, path, axis, values in action_channels(arms[kind], layout, channels, True):
                f = curves.pop((path, axis), None)
                check(f and not f.mute and not f.modifiers and not (f.group and f.group.mute),
                      'Missing, muted or modified channel ' + path)
                keys = f.keyframe_points
                check(len(keys) == len(times), 'Changed sample count')
                keys.foreach_get('co', data.ravel())
                keys.foreach_get('interpolation', interpolation)
                check((interpolation == LINEAR).all() and np.array_equal(times, data[:,0]),
                      'Keep linear interpolation and sample times')
                check(np.isfinite(data).all(), 'Non-finite control value')
                expected = values.astype(np.float32, copy=False)
                changed = np.flatnonzero(data[:,1] != expected)
                if not len(changed):
                    continue
                check(not bone.startswith(('DEF.', 'Socket.')), 'Derived channel ' + path)
                changes.append(dict(path=path, axis=axis, samples=[
                    [int(i), float(expected[i]), float(data[i,1])] for i in changed]))
            check(not curves, 'Unexpected animation channel')
            actions[label] = dict(source=group['source'], file=group['path'], tracks=changes)
    check(not pending, 'Unknown actions')
    return dict(format=FORMAT, weapon=hero.get('preview_weapon', 'blade') if hero else 'blade',
                actions=actions)


def rebuild(record, folder):
    check(record['format'] == FORMAT, 'Unknown motion format')
    actions = record['actions']
    index = catalog(actions)
    known = {g['id']+'/'+t['name']: g['source'] for g in index['groups'] for t in g['clips']}
    check(actions and all(known.get(label) == a['source'] for label, a in actions.items()),
          'Stale or unknown motion source')
    check(record['weapon'] in ['bare','blade','gun','both','stowed'], 'Unknown preview mode')
    args = SimpleNamespace(command='build', source=CAST/'base.blend', output=folder/'basis.blend',
                           controls=True, weapon=record['weapon'], clips=list(actions))
    build(args, index)
    for action in bpy.data.actions:
        curves = {(f.data_path, f.array_index): f for f in action.fcurves}
        for change in actions[action['source_take']]['tracks']:
            f = curves.pop((change['path'], change['axis']), None)
            check(f, 'Unknown or duplicate channel')
            last = -1
            for i, old, new in change['samples']:
                check(type(i) is int and last < i < len(f.keyframe_points), 'Invalid sample index')
                point = f.keyframe_points[i]
                check(point.co.y == old and np.isfinite(new), 'Stale sample reference or non-finite edit')
                point.co.y = new
                last = i
            f.update()
    result = folder/'restored.blend'
    status = bpy.ops.wm.save_as_mainfile(filepath=str(result), compress=True, relative_remap=False)
    check(status == {'FINISHED'}, 'Unable to restore project')
    return result


def baked(project, folder):
    export(SimpleNamespace(source=project, output=folder, exact=False, verify=False))
    return json.loads((folder/'edits.json').read_text())


def snapshot(project, output):
    check(output.suffix == '.json' and not output.exists(), 'Choose a new JSON file')
    with TemporaryDirectory() as tmp:
        folder = Path(tmp)
        bpy.ops.wm.open_mainfile(filepath=str(project.resolve()), use_scripts=False, load_ui=False)
        record = capture()
        original = baked(project, folder/'original')
        restored = rebuild(record, folder)
        check(baked(restored, folder/'trial') == original, 'Edit depends on unsupported project state')
        check(capture() == record, 'Restored keys differ')
        record['baked'] = original
    output.parent.mkdir(parents=True, exist_ok=True)
    with output.open('x', encoding='utf8') as f:
        json.dump(record, f, indent=2, allow_nan=False)
        f.write('\n')


def restore(path, output):
    check(output.suffix == '.blend' and not output.exists(), 'Choose a new .blend file')
    record = json.loads(path.read_text())
    expected = record.pop('baked')
    with TemporaryDirectory() as tmp:
        folder = Path(tmp)
        project = rebuild(record, folder)
        check(baked(project, folder/'trial') == expected, 'Baked poses changed')
        check(capture() == record, 'Restored keys differ')
        output.parent.mkdir(parents=True, exist_ok=True)
        with project.open('rb') as src, output.open('xb') as dst:
            copyfileobj(src, dst)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('command', choices=['snapshot', 'restore'])
    parser.add_argument('input', type=Path)
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    (snapshot if args.command == 'snapshot' else restore)(args.input, args.output)
    print('Saved', args.output)
