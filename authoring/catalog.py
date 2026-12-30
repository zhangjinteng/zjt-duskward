"""Trace editable models, takes and controls to the actual runtime assets."""
from argparse import ArgumentParser
from hashlib import sha256
import json
from pathlib import Path

import bpy

from glb.studio import Source, open_project, public_file
from sculpt import OUT, open_blend, require

CATALOG = OUT/'catalog.json'


def read(path):
    return json.loads(path.read_text())


def sources():
    """Keep packed and decoded hashes separate; verify both sides of each link."""
    result = {}

    def register(path, decoded=None, packed=None):
        digest = sha256(public_file(path).read_bytes()).hexdigest()
        if packed:
            require(digest == packed, 'Source changed ' + path)
        result[path] = dict(sha256=digest)
        if decoded:
            file, expected = decoded
            require(sha256(file.read_bytes()).hexdigest() == expected, 'Decoded source changed ' + path)
            result[path].update(decoded=expected, local=file.relative_to(OUT).as_posix())

    cast = OUT/'cast/input'
    inputs = read(cast/'sources.json')
    for name, info in inputs.items():
        register(info['path'], (cast/name, info['decoded']))
        require(result[info['path']]['sha256'].startswith(info['hash']), 'Stale cast metadata')
    meshes = {}
    open_blend(OUT/'cast/base.blend')
    for obj in bpy.context.scene.objects:
        if 'cast_kind' in obj:
            kind = obj['cast_kind']
            path = inputs[kind+'.mesh']['path']
            require(obj['source_sha256'] == result[path]['decoded'], 'Stale cast project')
            maps = {}
            for slot in obj.material_slots:
                for node in slot.material.node_tree.nodes:
                    if node.type != 'TEX_IMAGE':
                        continue
                    image = node.image
                    name = Path(image.filepath_raw).name
                    require(image.packed_file and image.packed_file.data == (cast/name).read_bytes(),
                            'Changed embedded texture '+name)
                    # Both generated PNGs unpack separate channels of the original enamel mask.
                    source = 'shell.bin' if name in ['shell-mask.png', 'shell-preview.png'] else name
                    maps[name] = inputs[source]['path']
            meshes['cast/'+kind] = dict(file=path, project='cast/base.blend', node=obj.name,
                                         vertices=len(obj.data.vertices), maps=maps)

    glb = OUT/'glb'
    models = read(glb/'sources/index.json')
    for item in models:
        name = item['name']
        register(item['path'], (glb/'sources'/(name+'.glb'), item['sha256']), item['packedSha256'])
        path = glb/'projects'/(name+'.blend')
        open_project(path, item)
        maps = []
        if name.startswith(('male-', 'female-')):
            for image in bpy.data.images:
                texture = '/wardrobe/maps/'+Path(image.filepath_raw).name
                require(image.packed_file, 'Unpacked texture '+texture)
                register(texture, packed=sha256(image.packed_file.data).hexdigest())
                maps.append(texture)
            maps.sort()
        model = Source(item).doc
        for node in model['nodes']:
            if 'mesh' not in node:
                continue
            obj = bpy.data.objects[node['name']]
            meshes[name+'/'+node['name']] = dict(
                file=item['path'], project=path.relative_to(OUT).as_posix(), node=node['name'],
                vertices=len(obj.data.vertices), mesh=node['mesh'], skin=node.get('skin'),
                materials=[s.name for s in obj.material_slots], maps=maps, actions=item['actions'])
    require(len(meshes) == 4+sum(item['meshes'] for item in models),
            'Incomplete model index')

    tracks = OUT/'motion/tracks'
    index = read(tracks/'index.json')
    actions = {}
    for group in index['groups']:
        path = group['path']
        register(path, (tracks/(group['id']+'.f32'), group['decoded']), group['source'])
        for clip in group['clips']:
            label = group['id']+'/'+clip['name']
            actions[label] = dict(file=path, rig=group['kind'], samples=clip['frames']+1,
                                  seconds=clip['seconds'], floatOffset=clip['offset'],
                                  stride=index['rigs'][group['kind']]['stride'])
    require(len(actions) == index['summary']['clips'], 'Missing or duplicate action')
    return dict(sources=result, meshes=meshes, actions=actions, controls=controllers(index['rigs']))


def controllers(rigs):
    """Differentiate sampled slots, runtime-derived drivers and authoring aids."""
    open_blend(OUT/'motion/rig.blend')
    records = {}
    for kind, rig in rigs.items():
        arm = bpy.data.objects['DW.'+kind]
        roles = {}
        for i, joint in enumerate(rig['joints']):
            roles[joint['name']] = dict(origin='sample', offset=i*8, width=8, channel='FK',
                                        editingParent=joint['parent'])
        for i, key in enumerate(rig['keys']):
            roles['FX.'+key] = dict(origin='sample', offset=rig['count']*8+i*3, width=3, channel='FX')
        for i, (bone, parent, *_) in enumerate(rig.get('shell', {}).get('bones', [])):
            roles['DEF.'+bone] = dict(origin='corrective-solver', slot=i, sourceParentSlot=parent)
        for i, s in enumerate(rig['sockets']):
            roles['Socket.'+str(i)] = dict(origin='socket', slot=i, joint=s['joint'])
        for name in rig.get('markers', {}).get('nodachi', {}):
            roles['Blade.'+name] = dict(origin='blade-marker', weapon='nodachi')
        for bone in arm.pose.bones:
            for ik in bone.constraints:
                require(ik.type == 'IK' and ik.target == arm and ik.influence == 0 and ik.chain_count == 2
                        and not ik.use_stretch, 'Changed reference IK')
                roles[ik.subtarget] = dict(origin='reconstructed-IK', chain=[bone.parent.name, bone.name],
                                           influence=ik.path_from_id('influence'))
        require(set(roles) == set(arm.data.bones.keys()), 'Unmapped controls')
        for name, record in roles.items():
            b = arm.data.bones[name]
            parent = b.parent.name if b.parent else None
            require(record.get('editingParent', parent) == parent, 'Parent changed ' + name)
            records[kind+'/'+name] = dict(record, editingParent=parent, deforms=b.use_deform)
    return records


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('--find', help='Search a previously verified catalog by key')
    args = parser.parse_args()
    if args.find:
        for group, rows in read(CATALOG).items():
            for key, record in rows.items():
                if args.find.casefold() in key.casefold():
                    print(group, key, json.dumps(record, ensure_ascii=False))
    else:
        result = sources()
        CATALOG.write_text(json.dumps(result, ensure_ascii=False, indent=2, sort_keys=True)+'\n')
        print('Verified source catalog', {key: len(rows) for key, rows in result.items()}, flush=True)
