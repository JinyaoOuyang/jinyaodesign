"""Blender-authored idle/hover clips for the three supporting homepage scenes.

NLA tracks share names across objects so glTF exports one clip per interaction.
Runtime only crossfades those clips; all secondary movement is authored here.
"""
from __future__ import annotations
import math
import bpy
from mathutils import Vector


def group_parts(parts, prefix, name, pivot):
    objects = [o for o in parts if o.name.startswith(prefix)]
    if not objects:
        return None
    group = bpy.data.objects.new(name, None)
    bpy.context.collection.objects.link(group)
    group.parent = objects[0].parent
    group.location = pivot
    bpy.context.view_layer.update()
    for obj in objects:
        matrix = obj.matrix_world.copy()
        obj.parent = group
        obj.matrix_world = matrix
    parts.append(group)
    return group


def clip(obj, name, channels):
    obj.animation_data_create()
    action = bpy.data.actions.new(f'{obj.name}_{name}')
    obj.animation_data.action = action
    for path, keys in channels.items():
        for frame, value in keys:
            setattr(obj, path, value)
            obj.keyframe_insert(data_path=path, frame=frame, group=name)
    slot = obj.animation_data.action_slot
    obj.animation_data.action = None
    track = obj.animation_data.nla_tracks.new()
    track.name = name
    strip = track.strips.new(name, 1, action)
    if slot:
        strip.action_slot = slot
    strip.extrapolation = 'NOTHING'
    return action


def motion(root, parts, kind):
    scene = bpy.context.scene
    scene.render.fps = 30
    scene.frame_start = 1
    scene.frame_end = 121
    by_name = {o.name: o for o in parts}
    if kind == 'trail':
        body = by_name['CompassBody']
        dial = group_parts(parts, 'Needle', 'NeedleMotion', body.location)
        # Dial normal follows the compass face's existing tilt.
        if dial:
            # Rotate about the tilted normal without changing the rest pose.
            axis = body.rotation_euler.to_matrix() @ Vector((0, 0, 1))
            dial.rotation_mode = 'QUATERNION'
            from mathutils import Quaternion
            idle = [(f, Quaternion(axis, a)) for f,a in [(1,0),(31,.06),(61,0),(91,-.06),(121,0)]]
            # Intermediate samples preserve a full turn through glTF quaternion
            # interpolation (which otherwise takes the shortest arc).
            hover = [(1+i, Quaternion(axis, math.tau * (i/36))) for i in range(37)]
            clip(dial, 'idle', {'rotation_quaternion': idle})
            clip(dial, 'hover', {'rotation_quaternion': hover})
    elif kind == 'storefront':
        body = by_name['Bag_Body']
        bag = group_parts(parts, 'Bag_', 'ShoppingBagMotion', body.location)
        home = bag.location.copy()
        clip(bag, 'idle', {'location': [(1,home),(31,home+Vector((0,0,.018))),(61,home),(91,home-Vector((0,0,.012))),(121,home)]})
        clip(bag, 'hover', {
            'location': [(1,home),(12,home+Vector((0,0,.18))),(25,home+Vector((0,0,.13))),(37,home)],
            'rotation_euler': [(1,(0,0,0)),(12,(0,.12,-.08)),(25,(0,-.08,.05)),(37,(0,0,0))],
        })
        button = by_name['AddToCart']
        home_scale = button.scale.copy()
        clip(button, 'idle', {'scale': [(1,home_scale),(121,home_scale)]})
        clip(button, 'hover', {'scale': [(1,home_scale),(9,home_scale*1.12),(18,home_scale),(37,home_scale)]})
    elif kind == 'showroom':
        hand = group_parts(parts, 'Hand_', 'GestureMotion', (0.34,-.46,.52))
        home = hand.location.copy()
        clip(hand, 'idle', {'location': [(1,home),(61,home+Vector((0,0,.025))),(121,home)]})
        clip(hand, 'hover', {
            'location': [(1,home),(12,home+Vector((-.13,0,.18))),(25,home+Vector((.12,0,.13))),(37,home)],
            'rotation_euler': [(1,(0,0,0)),(12,(0,-.15,-.12)),(25,(0,.1,.12)),(37,(0,0,0))],
        })
        for i in range(3):
            panel = by_name[f'ScreenCard{i}']
            home = panel.location.copy()
            clip(panel,'idle',{'location': [(1,home),(121,home)]})
            clip(panel,'hover',{'location': [(1,home),(8+i*4,home),(18+i*4,home+Vector((0,-.045,.075))),(37,home)]})
    scene.frame_set(1)
