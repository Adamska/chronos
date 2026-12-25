import math
import os
import sys

import bpy

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.dont_write_bytecode = True

import havoc
import places
import sanctuaries
import ships
import units
import wonders

MODELS = {**units.MODELS, **ships.MODELS, **places.MODELS, **sanctuaries.MODELS, **havoc.MODELS, **wonders.MODELS}


def main():
    args = sys.argv[sys.argv.index("--") + 1 :]
    out, names = args[0], args[1:] or list(MODELS)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    columns = 6
    for slot, name in enumerate(names):
        kit = MODELS[name]()
        verts, faces, colors = [], [], []
        for part in kit.parts:
            base = len(verts)
            verts.extend(part.verts)
            faces.extend(tuple(i + base for i in face) for face in part.faces)
            colors.extend([part.color] * len(part.verts))
        size = max(max(abs(c) for c in v) for v in verts)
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
    camera.location = (middle[0], middle[1] - 20, 20)
    camera.rotation_euler = (math.radians(45), 0, 0)
    scene.collection.objects.link(camera)
    scene.camera = camera
    scene.render.engine = "BLENDER_WORKBENCH"
    shading = scene.display.shading
    shading.light, shading.color_type, shading.show_cavity = "STUDIO", "VERTEX", True
    shading.show_shadows = True
    scene.render.resolution_x, scene.render.resolution_y = 1800, round(1800 * rows * 1.85 / (columns * 2.4))
    camera.data.sensor_fit = "HORIZONTAL"
    camera.data.ortho_scale = columns * 2.4
    scene.render.filepath = out
    bpy.ops.render.render(write_still=True)


main()
