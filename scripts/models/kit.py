import math
from contextlib import contextmanager

import bmesh
import bpy
from mathutils import Matrix, Vector

from pigments import CLOTH as FABRIC
from pigments import nearest, stuff_for

STILL, SWING, WHEEL, OAR, CLOTH, BOB, PROPELLER, FLAME, SMOKE, STRIKE = range(10)
NOBODY, VICTOR, FALLS, FLEES, ADVANCE, BREACH, LEAVES, ARRIVES, SCAFFOLD, WORKS, SINKS = range(11)
TAU = math.tau


def rgb(value):
    value = value.lstrip("#")
    return tuple(((int(value[i : i + 2], 16) / 255) ** 2.2) for i in (0, 2, 4))


class Part:
    def __init__(self, verts, faces, color, metal, motion, pivot, stuff=0, role=(0, 0.0)):
        self.verts, self.faces, self.color = verts, faces, color
        self.metal, self.motion, self.pivot, self.stuff, self.role = metal, motion, pivot, stuff, role


class Kit:
    def __init__(self, building=False):
        self.parts = []
        self.building = building
        self.frame = Matrix.Identity(4)
        self.motion = (STILL, 0.0, 0.0)
        self.pivot = Vector((0, 0, 0))
        self.role = (NOBODY, 0.0)

    @contextmanager
    def at(self, x=0, y=0, z=0, yaw=0, pitch=0, roll=0, scale=1):
        saved = self.frame
        turn = Matrix.Rotation(yaw, 4, "Z") @ Matrix.Rotation(pitch, 4, "X") @ Matrix.Rotation(roll, 4, "Y")
        size = scale if isinstance(scale, tuple) else (scale,) * 3
        self.frame = saved @ Matrix.Translation((x, y, z)) @ turn @ Matrix.Diagonal((*size, 1))
        yield self
        self.frame = saved

    @contextmanager
    def move(self, kind, pivot=(0, 0, 0), phase=0.0, amount=0.5):
        saved = (self.motion, self.pivot)
        self.motion, self.pivot = (kind, phase % 1.0, amount), self.frame @ Vector(pivot)
        yield self
        self.motion, self.pivot = saved

    @contextmanager
    def act(self, role, delay=0.0):
        saved = self.role
        self.role = (role, delay % 1.0)
        yield self
        self.role = saved

    def add(self, bm, color, metal=0.0, crease=38, thick=False, shape="solid"):
        bm.normal_update()
        if not thick:
            bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        sharp = [edge for edge in bm.edges if len(edge.link_faces) == 2 and edge.calc_face_angle(0) > math.radians(crease)]
        if sharp:
            bmesh.ops.split_edges(bm, edges=sharp)
        bmesh.ops.triangulate(bm, faces=bm.faces)
        bm.verts.index_update()
        verts = [self.frame @ vert.co for vert in bm.verts]
        faces = [tuple(vert.index for vert in face.verts) for face in bm.faces]
        if self.frame.determinant() < 0:
            faces = [face[::-1] for face in faces]
        family, shade = nearest(color)
        stuff = FABRIC if thick or self.motion[0] == CLOTH else stuff_for(family, shade, shape, self.building)
        self.parts.append(Part(verts, faces, rgb(shade), metal, self.motion, self.pivot.copy() if self.motion[0] else self.frame @ Vector((0, 0, 0)), stuff, self.role))
        bm.free()

    def box(self, size, at, color, taper=1.0, rot=(0, 0, 0), metal=0.0, bevel=0.0):
        bm = bmesh.new()
        bmesh.ops.create_cube(bm, size=1)
        for vert in bm.verts:
            shrink = taper if vert.co.z > 0 else 1
            vert.co = Vector((vert.co.x * size[0] * shrink, vert.co.y * size[1] * shrink, vert.co.z * size[2]))
        if bevel:
            bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bevel, segments=1, affect="EDGES")
        self.place(bm, at, rot)
        self.add(bm, color, metal, shape="box")

    def cone(self, low, high, height, at, color, sides=12, rot=(0, 0, 0), metal=0.0):
        bm = bmesh.new()
        bmesh.ops.create_cone(bm, cap_ends=True, segments=sides, radius1=low, radius2=max(high, 1e-4), depth=height)
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-3)
        self.place(bm, (at[0], at[1], at[2] + height / 2), rot)
        self.add(bm, color, metal, shape="cone")

    def ball(self, radii, at, color, detail=2, rot=(0, 0, 0), metal=0.0, floor=None):
        bm = bmesh.new()
        bmesh.ops.create_icosphere(bm, subdivisions=detail, radius=1)
        size = radii if isinstance(radii, tuple) else (radii,) * 3
        bmesh.ops.scale(bm, vec=size, verts=bm.verts)
        if floor is not None:
            cut = bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, floor), plane_no=(0, 0, 1), clear_inner=True)
            del cut
        self.place(bm, at, rot)
        self.add(bm, color, metal, crease=60, shape="ball")

    def lathe(self, profile, at, color, sides=20, metal=0.0, rot=(0, 0, 0), crease=38):
        bm = bmesh.new()
        rings = [[bm.verts.new((radius * math.cos(TAU * i / sides), radius * math.sin(TAU * i / sides), z)) for i in range(sides)] for radius, z in profile]
        for low, high in zip(rings, rings[1:]):
            for i in range(sides):
                bm.faces.new((low[i], low[(i + 1) % sides], high[(i + 1) % sides], high[i]))
        bm.faces.new(rings[0][::-1])
        bm.faces.new(rings[-1])
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4)
        self.place(bm, at, rot)
        self.add(bm, color, metal, crease)

    def prism(self, outline, depth, at, color, rot=(0, 0, 0), metal=0.0):
        bm = bmesh.new()
        front = [bm.verts.new((x, -depth / 2, z)) for x, z in outline]
        back = [bm.verts.new((x, depth / 2, z)) for x, z in outline]
        bm.faces.new(front)
        bm.faces.new(back[::-1])
        for i in range(len(outline)):
            j = (i + 1) % len(outline)
            bm.faces.new((front[j], front[i], back[i], back[j]))
        self.place(bm, at, rot)
        self.add(bm, color, metal, shape="prism")

    def tube(self, points, radii, color, sides=8, metal=0.0):
        points = [Vector(point) for point in points]
        radii = radii if isinstance(radii, (list, tuple)) else [radii] * len(points)
        bm = bmesh.new()
        rings = []
        for i, point in enumerate(points):
            direction = (points[min(i + 1, len(points) - 1)] - points[max(i - 1, 0)]).normalized()
            side = direction.cross(Vector((1, 0, 0)) if abs(direction.x) < 0.9 else Vector((0, 1, 0))).normalized()
            up = side.cross(direction)
            rings.append([bm.verts.new(point + (side * math.cos(TAU * k / sides) + up * math.sin(TAU * k / sides)) * radii[i]) for k in range(sides)])
        for low, high in zip(rings, rings[1:]):
            for k in range(sides):
                bm.faces.new((low[k], low[(k + 1) % sides], high[(k + 1) % sides], high[k]))
        bm.faces.new(rings[0])
        bm.faces.new(rings[-1][::-1])
        self.add(bm, color, metal, crease=70)

    def sheet(self, surface, columns, rows, color, thickness=0.012, metal=0.0):
        bm = bmesh.new()
        layers = []
        for offset in (-thickness / 2, thickness / 2):
            layers.append([[bm.verts.new(Vector(surface(u / columns, v / rows)) + Vector((0, offset, 0))) for u in range(columns + 1)] for v in range(rows + 1)])
        for index, grid in enumerate(layers):
            for v in range(rows):
                for u in range(columns):
                    quad = (grid[v][u], grid[v][u + 1], grid[v + 1][u + 1], grid[v + 1][u])
                    bm.faces.new(quad if index == 0 else quad[::-1])
        self.add(bm, color, metal, crease=80, thick=True)

    def sculpt(self, chains, color, voxel=0.03, triangles=500, metal=0.0):
        bm = bmesh.new()
        for chain in chains:
            for (a, ra), (b, rb) in zip(chain, chain[1:] or chain):
                a, b = Vector(a), Vector(b)
                steps = max(1, int((b - a).length / max(min(ra, rb) * 0.45, 1e-3)))
                for i in range(steps + 1):
                    t = i / steps
                    ball = bmesh.ops.create_icosphere(bm, subdivisions=1, radius=ra + (rb - ra) * t)
                    bmesh.ops.translate(bm, vec=a.lerp(b, t), verts=ball["verts"])
        mesh = bpy.data.meshes.new("sculpt")
        bm.to_mesh(mesh)
        bm.free()
        thing = bpy.data.objects.new("sculpt", mesh)
        bpy.context.collection.objects.link(thing)
        remesh = thing.modifiers.new("remesh", "REMESH")
        remesh.mode, remesh.voxel_size = "VOXEL", voxel
        smooth = thing.modifiers.new("smooth", "SMOOTH")
        smooth.factor, smooth.iterations = 0.5, 4
        reduce = thing.modifiers.new("reduce", "DECIMATE")
        dense = thing.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh()
        reduce.ratio = min(1.0, triangles / max(1, len(dense.loop_triangles) or sum(len(p.vertices) - 2 for p in dense.polygons)))
        bpy.context.view_layer.update()
        result = bpy.data.meshes.new_from_object(thing.evaluated_get(bpy.context.evaluated_depsgraph_get()))
        out = bmesh.new()
        out.from_mesh(result)
        bpy.data.objects.remove(thing)
        bpy.data.meshes.remove(result)
        self.add(out, color, metal, crease=75)

    def stamp(self, other, x=0, y=0, z=0, yaw=0, scale=1, phase=0.0):
        with self.at(x, y, z, yaw=yaw, scale=scale):
            for part in other.parts:
                kind, own, amount = part.motion
                self.parts.append(Part([self.frame @ v for v in part.verts], part.faces, part.color, part.metal, (kind, (own + phase) % 1, amount), self.frame @ part.pivot, part.stuff, self.role if self.role[0] else part.role))

    @staticmethod
    def place(bm, at, rot):
        turn = Matrix.Rotation(rot[2], 4, "Z") @ Matrix.Rotation(rot[1], 4, "Y") @ Matrix.Rotation(rot[0], 4, "X")
        bmesh.ops.transform(bm, matrix=Matrix.Translation(at) @ turn, verts=bm.verts)
