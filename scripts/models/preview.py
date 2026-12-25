import math
import os
import sys

import bpy

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.dont_write_bytecode = True

import antiquity
import armies
import cities
import courts
import folk
import frontier
import havoc
import leaders
import medieval
import modernity
import monuments
import naval
import objects
import places
import sanctuaries
import ships
import shrines
import strongholds
import units
import wonders
from kit import SCAFFOLD

MODELS = {name: make for module in (units, armies, folk, ships, places, cities, sanctuaries, antiquity, medieval, courts, modernity, objects, shrines, havoc, wonders, monuments, strongholds, frontier, naval, leaders) for name, make in module.MODELS.items()}


def main():
    args = sys.argv[sys.argv.index("--") + 1 :]
    out, names = args[0], args[1:] or list(MODELS)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    plate = "PLATE" in os.environ
    columns = int(os.environ.get("PLATE", 6))
    for slot, name in enumerate(names):
        kit = MODELS[name]()
        verts, faces, colors = [], [], []
        for part in kit.parts:
            if plate and part.role[0] == SCAFFOLD:
                continue
            base = len(verts)
            verts.extend(part.verts)
            faces.extend(tuple(i + base for i in face) for face in part.faces)
            colors.extend([part.color] * len(part.verts))
        size = max(math.hypot(v[0], v[1], v[2] * 0.8) for v in verts) * (0.92 if plate else 1)
        mesh = bpy.data.meshes.new(name)
        mesh.from_pydata([v / size for v in verts], [], faces)
        layer = mesh.color_attributes.new("Color", "FLOAT_COLOR", "POINT")
        for i, color in enumerate(colors):
            layer.data[i].color = (*color, 1)
        thing = bpy.data.objects.new(name, mesh)
        thing.location = ((slot % columns) * 2.3, -(slot // columns) * 2.6, 0)
        thing.rotation_euler = (0, 0, math.radians(-125))
        scene.collection.objects.link(thing)
    rows = (len(names) - 1) // columns + 1
    camera = bpy.data.objects.new("camera", bpy.data.cameras.new("camera"))
    camera.data.type = "ORTHO"
    camera.data.ortho_scale = max(columns * 2.4, rows * 2.4)
    middle = ((columns - 1) * 1.15, -(rows - 1) * 1.3, 0.4)
    lift = 0.4 if plate else 0
    camera.location = (middle[0], middle[1] - 20 + lift, 20)
    camera.rotation_euler = (math.radians(45), 0, 0)
    scene.collection.objects.link(camera)
    scene.camera = camera
    scene.render.engine = "BLENDER_WORKBENCH"
    shading = scene.display.shading
    shading.light, shading.color_type, shading.show_cavity = "STUDIO", "VERTEX", True
    shading.show_shadows = True
    scene.render.resolution_x, scene.render.resolution_y = 1800, round(1800 * rows * (2.08 if plate else 1.85) / (columns * 2.4))
    camera.data.sensor_fit = "HORIZONTAL"
    camera.data.ortho_scale = columns * 2.4
    if plate:
        scene.render.film_transparent = True
        scene.render.image_settings.color_mode = "RGBA"
        shading.show_object_outline = True
        shading.object_outline_color = (0.09, 0.05, 0.02)
        scene.render.resolution_percentage = 130
    scene.render.filepath = out
    bpy.ops.render.render(write_still=True)


main()
