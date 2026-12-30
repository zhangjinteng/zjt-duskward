"""Reopen the complete saved .blend library and check every curve and sample."""
from pathlib import Path
import argparse
import json
import sys

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from rig import TRACKS, OUT, Layout, check, read_group, sample_times, LINEAR


def curve_names(arm, layout):
    names = []
    for i, name in enumerate(layout.names):
        path = arm.pose.bones[name].path_from_id()
        for prop, size in [('location',3),('rotation_quaternion',4),('scale',3)]:
            if i >= layout.skin_count and prop != 'location':
                continue
            for axis in range(size):
                names.append((path+'.'+prop,axis))
    return names


def check_action(action, names, layout, take, raw, skin):
    check(len(action.fcurves) == len(names), 'Wrong curve count')
    times = sample_times(take)
    channels = layout.channels(raw, skin)
    n = layout.skin_count
    expected = np.concatenate((channels[:,:n].reshape(len(times),-1),
                               channels[:,n:,:3].reshape(len(times),-1)),axis=1)
    positions = np.empty((len(names),len(times),2), np.float32)
    interp = np.empty((len(names),len(times)), np.int32)
    for i, curve in enumerate(action.fcurves):
        check((curve.data_path,curve.array_index)==names[i], 'Unexpected channel in '+action.name)
        keys = curve.keyframe_points
        check(len(keys)==len(times), 'Lost sample '+action.name)
        keys.foreach_get('co',positions[i].ravel())
        keys.foreach_get('interpolation',interp[i])
    check(np.all(interp == LINEAR), 'Unexpected interpolation '+action.name)
    check(np.all(positions[:,:,0] == times), 'Sample time drift '+action.name)
    delta = float(np.max(np.abs(positions[:,:,1].T - expected)))
    check(delta < 1.2e-5, f'{action.name} channel drift {delta}')
    return positions.shape[0]*len(times), delta


def verify(path):
    index = json.loads((TRACKS/'index.json').read_text())
    groups = {g['id']:g for g in index['groups']}
    records = json.loads(path.read_text())
    expected = {g['id']+'/'+c['name'] for g in groups.values() for c in g['clips']}
    labels = [label for names in records.values() for label in names]
    check(len(labels)==len(set(labels)) and set(labels)==expected, 'Incomplete or duplicated library')
    report = dict(files=len(records), clips=0, samples=0, keyframes=0, maxChannelError=0.)
    for filename, labels in records.items():
        bpy.ops.wm.open_mainfile(filepath=str((path.parent/filename).resolve()))
        arms = {o['motion_kind']:o for o in bpy.context.scene.objects if o.get('motion_kind')}
        actions = {a['source_take']:a for a in bpy.data.actions if a.get('source_take')}
        check(set(actions)==set(labels) and len(actions)==len(bpy.data.actions),filename)
        for gid in sorted({label.split('/')[0] for label in labels}):
            group = groups[gid]
            kind = group['kind']
            arm = arms[kind]
            layout = Layout(arm,index['rigs'][kind])
            names = curve_names(arm,layout)
            for take,raw,skin in read_group(TRACKS,group,layout.rig):
                label = gid+'/'+take['name']
                if label not in actions:
                    continue
                action = actions[label]
                check(action['source_sha256']==group['source'], 'Stale take '+label)
                count,error = check_action(action,names,layout,take,raw,skin)
                report['clips'] += 1
                report['samples'] += len(raw)
                report['keyframes'] += count
                report['maxChannelError'] = max(report['maxChannelError'],error)
    check(report['samples']==index['summary']['samples'],'Partial library')
    path.with_suffix('.audit.json').write_text(json.dumps(report,indent=2)+'\n')
    print(report)


if __name__=='__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('path',type=Path,nargs='?',default=OUT/'library/rig.library.json')
    verify(parser.parse_args().path)
