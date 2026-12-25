import json
import math
import os
import struct
import sys

import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree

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

MODELS = {name: make for module in (units, armies, folk, ships, places, cities, sanctuaries, antiquity, medieval, courts, modernity, objects, shrines, havoc, wonders, monuments, strongholds, frontier, naval, leaders) for name, make in module.MODELS.items()}
RAYS = 28


def hemisphere():
    golden = math.pi * (3 - math.sqrt(5))
    for i in range(RAYS):
        z = 1 - (i + 0.5) / RAYS
        radius = math.sqrt(1 - z * z)
        yield Vector((radius * math.cos(golden * i), radius * math.sin(golden * i), z))


def flatten(kit):
    verts, faces, meta = [], [], []
    for part in kit.parts:
        base = len(verts)
        verts.extend(part.verts)
        faces.extend(tuple(index + base for index in face) for face in part.faces)
        meta.extend([part] * len(part.verts))
    normals = [Vector() for _ in verts]
    for a, b, c in faces:
        normal = (verts[b] - verts[a]).cross(verts[c] - verts[a])
        for index in (a, b, c):
            normals[index] += normal
    return verts, faces, meta, [normal.normalized() if normal.length > 0 else Vector((0, 0, 1)) for normal in normals]


def occlusion(verts, faces, normals, size):
    ground = [Vector((x * size * 4, y * size * 4, -0.002)) for x, y in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    base = len(verts)
    tree = BVHTree.FromPolygons([*verts, *ground], [*faces, (base, base + 1, base + 2), (base, base + 2, base + 3)])
    rays = list(hemisphere())
    reach = size * 0.45
    light = []
    for vert, normal in zip(verts, normals):
        turn = normal.to_track_quat("Z", "Y")
        blocked = 0.0
        for ray in rays:
            hit = tree.ray_cast(vert + normal * size * 0.004, turn @ ray, reach)
            if hit[0] is not None:
                blocked += 1 - (hit[3] / reach) * 0.6
        light.append(max(0.16, 1 - blocked / RAYS * 1.15))
    return light


def welded(verts, normals, size):
    key = lambda vert: tuple(round(c / size * 4000) for c in vert)
    sums = {}
    for vert, normal in zip(verts, normals):
        sums[key(vert)] = sums.get(key(vert), Vector()) + normal
    return [sums[key(vert)].normalized() if sums[key(vert)].length > 1e-4 else normal for vert, normal in zip(verts, normals)]


def octahedral(direction):
    x, y, z = direction
    total = abs(x) + abs(y) + abs(z) or 1
    u, v = x / total, y / total
    if z < 0:
        u, v = (1 - abs(v)) * (1 if u >= 0 else -1), (1 - abs(u)) * (1 if v >= 0 else -1)
    low = max(0, min(255, round((u + 1) * 127.5)))
    high = max(0, min(255, round((v + 1) * 127.5)))
    return low + high * 256 - 32768


def export(name, kit, target):
    verts, faces, meta, normals = flatten(kit)
    size = max(max(abs(c) for c in vert) for vert in verts)
    light = occlusion(verts, faces, normals, size)
    shell = welded(verts, normals, size)
    turn = lambda v: (-v.x, v.z, v.y)
    short = lambda value: max(-32767, min(32767, round(value / size * 32767)))
    position, normal, color, pivot, motion = (bytearray() for _ in range(5))
    for vert, direction, hull, part, shade in zip(verts, normals, shell, meta, light):
        position += struct.pack("<4h", *(short(value) for value in turn(vert)), octahedral(turn(hull)))
        normal += struct.pack("<4b", *(round(value * 127) for value in turn(direction)), part.stuff)
        color += struct.pack("<4B", *(min(255, round((channel ** (1 / 2.2)) * 255)) for channel in part.color), round(part.metal * 255))
        pivot += struct.pack("<4h", *(short(value) for value in turn(part.pivot)), part.role[0] * 1000 + round(part.role[1] * 999))
        kind, phase, amount = part.motion
        motion += struct.pack("<4B", kind, round(phase * 255), min(255, round(amount * 255)), round(shade * 255))
    index = b"".join(struct.pack("<3H", a, b, c) for a, b, c in faces)
    if len(verts) > 65535:
        raise ValueError(f"{name} has too many vertices")
    head = json.dumps({"vertices": len(verts), "indices": len(faces) * 3, "size": round(size, 4)}).encode()
    head += b" " * (-len(head) % 4)
    with open(os.path.join(target, f"{name}.bin"), "wb") as file:
        file.write(struct.pack("<I", len(head)) + head + position + normal + color + pivot + motion + index)
    return len(verts), len(faces)


def main():
    args = sys.argv[sys.argv.index("--") + 1 :]
    target, wanted = args[0], args[1:] or list(MODELS)
    os.makedirs(target, exist_ok=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    for name in wanted:
        verts, faces = export(name, MODELS[name](), target)
        print(f"MODEL {name} {verts} vertices {faces} triangles", flush=True)


main()
