"""Full round-trip of a layered edit and reversible mute, never saving over source."""
from copy import deepcopy
import json
from pathlib import Path
from subprocess import run
import sys
from tempfile import TemporaryDirectory
from unittest.mock import patch as override

import numpy as np
from sculpt import OUT, capture, meshes, open_blend, origin, positions, prepare, require, save, xyz
from glb.studio import Source

sys.path.insert(0, str(Path(__file__).resolve().parent/'cast'))
from cast.export import collect, original, raw, to_game, write_patch


def rejects(callable_, message):
    try:
        callable_()
    except ValueError as error:
        require(message in str(error), str(error))
        return
    raise AssertionError('Failed to reject: ' + message)


def test_stale_inputs(scratch):
    # Exercise stale reference indexes without editing any real source or project.
    index = scratch/'glb/sources/index.json'
    index.parent.mkdir(parents=True)
    item = json.loads((OUT/'glb/sources/index.json').read_text())[0]
    item['packedSha256'] = 'stale'
    index.write_text(json.dumps([item]))
    with override('sculpt.OUT', scratch):
        rejects(lambda: origin(item['name']), 'Stale source')
    # Keep a consistent manifest and cast index but corrupt a same-size file.
    asset = next(iter(json.loads((OUT/'cast/input/sources.json').read_text()).values()))
    manifest = scratch/'src/config/solo-assets.json'
    manifest.parent.mkdir(parents=True)
    manifest.write_text(json.dumps({'files': {asset['path']: [asset['hash'], 4]}}))
    cached = scratch/'authoring/output/cast/input/sources.json'
    cached.parent.mkdir(parents=True)
    cached.write_text(json.dumps({'sample': asset}))
    source = scratch/'public/play'/(asset['hash']+asset['path'])
    source.parent.mkdir(parents=True)
    source.write_bytes(b'oops')
    with override('runtime_sources.ROOT', scratch):
        rejects(lambda: origin('cast'), 'Stale source')


def test_layers(asset, scratch):
    prepare(asset)
    moved = {}
    for name, obj in meshes().items():
        source = xyz(obj.data.vertices)
        require(np.array_equal(positions(obj), source), 'Initial shape drift')
        _, first = obj.data.shape_keys.key_blocks
        first.data[0].co.x += .016
        first.value = .25
        second = obj.shape_key_add(name='轮廓', from_mix=False)
        second.data[0].co.y -= .02
        second.value = .5
        third = obj.shape_key_add(name='Hidden', from_mix=False)
        third.data[1].co.z += .4
        third.mute = True
        # Some GLBs use centimetres: round each displacement to float32
        # before mixing, as Blender does on write to a shape-key point.
        expected = source + (xyz(first.data) - source) * .25 + (xyz(second.data) - source) * .5
        current = positions(obj)
        require(np.array_equal(current, expected), 'Incorrect mixed position')
        require(np.array_equal(current[1:], source[1:]), 'Secondary edits leaked')
        require(len(obj.data.shape_keys.key_blocks) == 4, 'Temporary key leaked')
        moved[name] = current

    project = scratch/(asset+'.blend')
    save(project)
    open_blend(project)
    snap = json.loads(json.dumps(capture(), allow_nan=False))
    require(len(snap['objects']) == len(moved), 'Missing object')
    if asset == 'cast':
        rejects(lambda: save(project), 'new .blend')
        stale = deepcopy(snap)
        stale['sources'].clear()
        rejects(lambda: prepare(asset, stale), 'Stale source')
        invalid = deepcopy(snap)
        points = invalid['objects']['Hero']['layers'][0]['points']
        points.append(points[0])
        rejects(lambda: prepare(asset, invalid), 'duplicate vertex')
        obj = meshes()['Hero']
        obj.data.vertices[0].co.x += .1
        rejects(lambda: positions(obj), 'Changed base')
    prepare(asset, snap)
    for name, obj in meshes().items():
        require(np.array_equal(positions(obj), moved[name]), 'Snapshot recovery drift')
    return len(moved)


def mute():
    for obj in meshes().values():
        for row in list(obj.data.shape_keys.key_blocks)[1:]:
            row.mute = True
        require(np.array_equal(positions(obj), xyz(obj.data.vertices)), 'Mute did not restore Basis')


def test_cast(scratch):
    total = test_layers('cast', scratch)
    patch = {}
    for obj in meshes().values():
        kind = obj['cast_kind']
        edited = collect(obj.data, kind, obj)
        source, faces, _ = original(kind)
        data = np.frombuffer(edited[kind+'.mesh'], '<f4', count=source.size,
                             offset=8 if kind == 'armor' else 0).reshape(source.shape)
        require(np.array_equal(data[:, :3], to_game(positions(obj))), 'Wrong cast vertex positions')
        touched = np.unique(faces[(faces == 0).any(axis=1)])
        require(np.array_equal(np.delete(data, touched, axis=0), np.delete(source, touched, axis=0)),
                'Non-neighbouring normals changed')
        require(np.array_equal(data[:, 6:], source[:, 6:]), 'UV or skin changed')
        patch.update(edited)
    write_patch(scratch, patch, False)
    mute()
    for obj in meshes().values():
        for file, data in collect(obj.data, obj['cast_kind'], obj).items():
            require(data == raw(file), 'Mute changed original bytes')
    return total


def test_glb(item, scratch):
    name = item['name']
    total = test_layers(name, scratch)
    src = Source(item)
    edited = src.patch()
    require(edited != src.raw, 'No GLB position edits')
    original = Source(item)
    changed = 0
    for mesh in src.doc['meshes']:
        for p in mesh['primitives']:
            key = p['attributes']['POSITION']
            changed += int(np.any(src.values(key) != original.values(key), axis=1).sum())
    require(changed == total, 'Unexpected GLB edit count')
    (scratch/(name+'.glb')).write_bytes(edited)
    mute()
    require(Source(item).patch() == original.raw, 'Mute changed original GLB')
    return total


def main():
    with TemporaryDirectory(dir=OUT) as tmp:
        scratch = Path(tmp)
        test_stale_inputs(scratch)
        total = test_cast(scratch)
        for item in json.loads((OUT/'glb/sources/index.json').read_text()):
            total += test_glb(item, scratch)
        run(['node', Path(__file__).with_suffix('.mjs'), scratch], check=True)
        print('Verified layered edits, snapshot recovery and exact rollback on', total, 'meshes')


if __name__ == '__main__':
    main()
