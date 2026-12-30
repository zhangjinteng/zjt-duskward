"""Exercise an actual Blender edit, reload the .blend and decode a staged patch."""
import json
from pathlib import Path
from subprocess import run
import sys
from tempfile import TemporaryDirectory

import bpy
import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from rig import ROOT, TRACKS, check

def test_edit():
    work = ROOT/'.work/motion'
    work.mkdir(parents=True,exist_ok=True)
    with TemporaryDirectory(dir=work) as tmp:
        base = Path(tmp)
        run([sys.executable, HERE/'rig.py', 'library', '--output', base/'test.blend',
             '--clips', 'hands/gun_fire_l', '--weapon', 'stowed'],check=True)
        source = base/'test.001.blend'
        bpy.ops.wm.open_mainfile(filepath=str(source))
        action = next(a for a in bpy.data.actions if a.get('source_take')=='hands/gun_fire_l')
        for name in ['root','FX.tip']:
            curve = action.fcurves.find(f'pose.bones["{name}"].location',index=0)
            curve.keyframe_points[3].co.y += .025
            curve.update()
        edited = base/'edit.blend'
        bpy.ops.wm.save_as_mainfile(filepath=str(edited),compress=True,relative_remap=False)
        run([sys.executable,HERE/'export.py','--source',edited,'--output',base],check=True)
        data = np.fromfile(base/'hands.f32','<f4')
        original = np.fromfile(TRACKS/'hands.f32','<f4')
        meta = json.loads((TRACKS/'index.json').read_text())
        pack = next(g for g in meta['groups'] if g['id']=='hands')
        take = next(c for c in pack['clips'] if c['name']=='gun_fire_l')
        rig = meta['rigs']['hero']
        frame = take['offset']+3*rig['stride']
        delta = data-original
        check(abs(delta[frame+4]-.025) < 1e-5, 'FK edit not applied')
        check(abs(delta[frame+rig['count']*8]-.025) < 1e-5, 'Anchor edit not applied')
        check(np.count_nonzero(delta)==rig['count']+1, 'Unrelated channel changed')
        check(not delta[:frame].any() and not delta[frame+rig['stride']:].any(), 'Other frames changed')
        run(['node',HERE/'pack.mjs',base,base/'patch'],check=True)
        patch = json.loads((base/'patch/files.json').read_text())
        check(list(patch)==[pack['path']], 'Wrong patch')
        print('Edited FK + anchor, preserved other samples, decoded the replacement.')


if __name__ == '__main__':
    test_edit()
