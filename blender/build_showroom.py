"""Symbolic clay showroom for the portfolio homepage, not installation evidence."""
from __future__ import annotations
import math
import sys
from pathlib import Path
import bpy
from mathutils import Vector
sys.path.insert(0, str(Path(__file__).resolve().parent))
from clay_kit import (BLEND_DIR, CLAY_DIR, CONCEPTS, add_cube, add_cylinder,
    clay_mat, clear_scene, export_and_render, flat_shade, parent_all,
    setup_camera, setup_cycles, setup_world_and_light, soft_bevel)
from selected_motion import motion


def main():
    clear_scene()
    parts=[]
    colors={'shell':'#EAE2D0','screen':'#526F7D','sage':'#9FC9B5',
            'sand':'#DEBC84','blue':'#8FD0DE','ink':'#4C565F','white':'#F4EFE3'}
    mats={k:clay_mat('showroom_'+k,c) for k,c in colors.items()}
    def box(name,size,pos,color,bevel=.012):
        o=add_cube(name,size=size,location=pos,mat=mats[color])
        if bevel: soft_bevel(o,width=bevel,segments=1)
        parts.append(o)
        return o
    # Three display panels give the scene an unmistakable spatial silhouette.
    # This is an editorial project symbol, not a reconstruction of the exhibit.
    box('DisplayFoot',(1.24,.20,.07),(0,.31,.035),'shell',.025)
    box('DisplayStand',(.13,.12,.30),(0,.34,.19),'shell',.015)
    for i,x in enumerate((-.4,0,.4)):
        box(f'DisplayShell{i}',(.39,.10,.68),(x,.31,.57),'shell',.025)
        box(f'DisplayFace{i}',(.34,.018,.59),(x,.251,.57),'screen',.012)
        box(f'ScreenCard{i}',(.26,.022,.19),(x,.233,.67),('blue','sage','sand')[i],.008)
        for j in range(2):
            box(f'ContentLine{i}_{j}',(.23-j*.06,.012,.012),(x,.232,.51-j*.06),'white',.002)
    # A miniature architectural model sits beside a gesture input station.
    box('ModelTable',(.38,.35,.06),(-.39,-.25,.09),'shell',.02)
    for i,(x,y,h) in enumerate(((-.47,-.22,.24),(-.32,-.22,.33),(-.4,-.34,.17))):
        box(f'Building{i}',(.105,.10,h),(x,y,.12+h*.5),'white',.008)
        box(f'BuildingRoof{i}',(.105,.10,.025),(x,y,.13+h),'sage',.004)
    ringbase=add_cylinder('GesturePedestal',radius=.23,depth=.09,location=(.35,-.28,.075),mat=mats['shell'],vertices=24)
    soft_bevel(ringbase,.015,2); parts.append(ringbase)
    bpy.ops.mesh.primitive_torus_add(major_radius=.205,minor_radius=.035,
        major_segments=24,minor_segments=6,location=(.35,-.28,.34),rotation=(math.pi/2,0,0))
    ring=bpy.context.active_object; ring.name='GestureRing'; ring.data.materials.append(mats['shell']); flat_shade(ring); parts.append(ring)
    box('InputSensor',(.10,.055,.025),(.35,-.28,.13),'ink',.006)
    # Simple low-poly hand cue, with separate fingers and palm.
    box('Hand_Palm',(.13,.055,.15),(.34,-.46,.52),'sand',.02)
    for i,h in enumerate((.10,.14,.15,.12)):
        box(f'Hand_Finger{i}',(.026,.045,h),(.292+i*.033,-.46,.59+h/2),'sand',.01)
    box('Hand_Thumb',(.035,.05,.095),(.25,-.46,.54),'sand',.01)
    root=parent_all(parts,'Showroom_Root')
    motion(root,parts,'showroom')
    setup_world_and_light(intensity=1.0)
    setup_camera(ortho_scale=2.1, aim=Vector((0,0,.43)))
    setup_cycles(exposure=-.2)
    return export_and_render(root,parts,
        blend_path=BLEND_DIR/'showroom_animated.blend',
        glb_path=CLAY_DIR/'showroom.glb',
        png_path=CONCEPTS/'showroom-blender-proto.png',animated=True)

if __name__=='__main__': print(main())
