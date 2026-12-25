import math

from beings import BRONZE, DARK, GOLD, LINEN, OCHRE, WOOD, horse, person
from kit import FLAME, SCAFFOLD, Kit
from masonry import arch, ring, stairs, tree
from places import MARBLE, MUD, PLASTER, SAND, STONE, TILE, gable, rampart

LAPIS = "#33505a"


def scaffold(k, width, depth, height):
    with k.act(SCAFFOLD):
        for x in (-width / 2, 0, width / 2):
            for y in (-depth / 2, depth / 2):
                k.tube([(x, y, 0), (x, y, height)], 0.014, WOOD, 4)
        for level in range(1, 4):
            for y in (-depth / 2, depth / 2):
                k.box((width, 0.07, 0.018), (0, y, height * level / 3.4), WOOD)
        for i in range(4):
            k.stamp(person(OCHRE if i % 2 else LINEN, "straw", weapon="hammer", strike=0.8, stride=0), (i % 2 - 0.5) * width * 0.6, (0.5 if i < 2 else -0.5) * depth, height * (1 + i % 2) / 3.4, scale=0.16)


def colosseum():
    k = Kit(building=True)
    levels, sides = 4, 28
    for level in range(levels):
        height = 0.2
        for i in range(sides):
            a = i * math.tau / sides
            if level > 2 and 4 < i < 13 or level > 1 and 6 < i < 11:
                continue
            x, y = math.cos(a) * 1.0, math.sin(a) * 0.82
            yaw = math.atan2(math.sin(a) / 0.82, math.cos(a)) + math.pi / 2
            k.box((0.235, 0.1, height), (x, y, level * height + height / 2), SAND, rot=(0, 0, yaw))
            if level < 3:
                arch(k, 0.1, 0.15, (x * 1.052, y * 1.063, level * height + 0.01), yaw=yaw)
    for step in range(4):
        with k.at(scale=(1, 0.82, 1)):
            k.lathe([(0.94 - step * 0.12, 0), (0.94 - step * 0.12, 0.42 - step * 0.09), (0.8 - step * 0.12, 0.42 - step * 0.09), (0.8 - step * 0.12, 0)], (0, 0, 0), PLASTER if step % 2 else SAND, 28)
    with k.at(scale=(1, 0.8, 1)):
        k.cone(0.44, 0.44, 0.03, (0, 0, 0), "#d8b97e", 28)
    scaffold(k, 2.1, 1.75, 0.85)
    return k


def pantheon():
    k = Kit(building=True)
    k.lathe([(0.72, 0), (0.72, 0.72), (0.66, 0.74), (0.63, 0.84), (0.52, 1.0), (0.34, 1.12), (0.12, 1.17), (0.11, 1.14)], (0, -0.35, 0), "#b89a68", 30, crease=30)
    k.box((1.1, 0.62, 0.1), (0, 0.6, 0.05), STONE)
    for i in range(8):
        k.lathe([(0.052, 0), (0.044, 0.56), (0.06, 0.62)], (-0.48 + i * 0.137, 0.86, 0.1), MARBLE, 8)
    for i in range(4):
        k.lathe([(0.052, 0), (0.044, 0.56), (0.06, 0.62)], (-0.48 + i * 0.32, 0.62, 0.1), MARBLE, 8)
    k.box((1.1, 0.62, 0.1), (0, 0.6, 0.77), MARBLE)
    gable(k, 1.16, 0.64, 0.28, (0, 0.6, 0.82), TILE)
    gable(k, 1.0, 0.65, 0.23, (0, 0.6, 0.83), MARBLE)
    k.box((1.0, 0.4, 0.86), (0, 0.24, 0.43), "#b89a68")
    scaffold(k, 1.6, 2.0, 1.0)
    return k


def aqueduct():
    k = Kit(building=True)
    for level, (count, width, height) in enumerate(((6, 0.4, 0.62), (6, 0.4, 0.5), (15, 0.16, 0.2))):
        z = (0, 0.62, 1.12)[level]
        for i in range(count + 1):
            x = -width * count / 2 + i * width
            k.box((width * 0.24, 0.26 - level * 0.05, height), (x, 0, z + height / 2), SAND)
        for i in range(count):
            x = -width * count / 2 + (i + 0.5) * width
            curve = [(math.cos(a) * width * 0.39, height * 0.55 + math.sin(a) * height * 0.33) for a in [math.pi * j / 6 for j in range(7)]]
            k.prism([(-width / 2, height), (-width / 2, height * 0.55), *curve[::-1], (width / 2, height * 0.55), (width / 2, height)], 0.22 - level * 0.05, (x, 0, z), "#c9a26a")
    k.box((2.5, 0.2, 0.06), (0, 0, 1.35), SAND)
    k.box((2.5, 0.5, 0.02), (0, 0, 0.01), "#577867")
    return k


def obelisk():
    k = Kit(building=True)
    for x, height in ((0, 1.85), (-0.62, 1.2), (0.58, 0.95)):
        k.box((0.4, 0.34, 0.1), (x, 0, 0.05), STONE)
        k.box((0.22, 0.16, height), (x, 0, 0.1 + height / 2), "#8a8272", 0.72)
        k.cone(0.115, 0.01, 0.12, (x, 0, 0.1 + height), GOLD, 4, (0, 0, math.pi / 4), 0.7)
        for i in range(int(height * 6)):
            k.box((0.13, 0.17, 0.018), (x, 0, 0.3 + i * 0.15), "#5d564c")
    return k


def abusimbel():
    k = Kit(building=True)
    k.prism([(-1.2, 0), (1.2, 0), (1.02, 1.15), (0.6, 1.36), (-0.4, 1.32), (-1.0, 1.1)], 0.7, (0, -0.5, 0), "#c08a52")
    k.prism([(-0.95, 0), (0.95, 0), (0.86, 1.08), (-0.86, 1.08)], 0.12, (0, -0.12, 0), SAND)
    for x in (-0.66, -0.26, 0.26, 0.66):
        k.box((0.3, 0.3, 0.26), (x, 0.08, 0.13), "#b08a58")
        k.box((0.22, 0.34, 0.1), (x, 0.12, 0.32), "#b08a58")
        for side in (-0.06, 0.06):
            k.box((0.08, 0.1, 0.3), (x + side, 0.26, 0.16), "#b08a58")
        k.box((0.24, 0.16, 0.32), (x, 0.0, 0.5), "#b08a58", 0.85)
        k.ball((0.075, 0.075, 0.09), (x, 0.03, 0.73), "#b08a58", 1)
        k.prism([(-0.11, 0), (0.11, 0), (0.06, 0.2), (-0.06, 0.2)], 0.06, (x, 0.0, 0.64), OCHRE)
        k.cone(0.05, 0.03, 0.14, (x, 0.02, 0.81), LINEN, 7)
    k.box((0.16, 0.04, 0.42), (0, -0.04, 0.21), DARK)
    return k


def ishtar():
    k = Kit(building=True)
    for x in (-0.52, 0.52):
        k.box((0.5, 0.5, 1.4), (x, 0, 0.7), LAPIS, 0.98)
        for i in range(4):
            k.box((0.08, 0.5, 0.1), (x - 0.19 + i * 0.125, 0, 1.45), "#416080")
        for row in range(4):
            for side in (-0.1, 0.12):
                k.box((0.13, 0.02, 0.07), (x + side, 0.255, 0.28 + row * 0.28), GOLD, metal=0.5)
                k.box((0.05, 0.02, 0.06), (x + side + 0.07, 0.257, 0.34 + row * 0.28), LINEN)
    k.box((0.56, 0.4, 0.55), (0, -0.02, 1.02), LAPIS)
    for i in range(4):
        k.box((0.08, 0.4, 0.1), (-0.2 + i * 0.133, -0.02, 1.34), "#416080")
    k.box((0.54, 0.38, 0.76), (0, -0.02, 0.38), LAPIS)
    arch(k, 0.36, 0.8, (0, 0.175, 0), depth=0.03)
    for side in (-1, 1):
        rampart(k, (side * 0.78, 0), (side * 1.5, 0), 0.8, MUD, 0.24)
    k.box((0.4, 1.0, 0.02), (0, 0.7, 0.01), SAND)
    return k


def apadana():
    k = Kit(building=True)
    k.box((2.1, 1.7, 0.24), (0, -0.1, 0.12), SAND, 0.98)
    for side in (-1, 1):
        stairs(k, 0.3, 0.6, 0.24, (side * 0.32, 0.78, 0), "#c9a26a", -side * math.pi / 2)
    for i in range(30):
        x, y = (i % 6 - 2.5) * 0.3, (i // 6 - 2) * 0.3 - 0.1
        k.lathe([(0.055, 0), (0.035, 0.05), (0.03, 0.86), (0.05, 0.9)], (x, y, 0.24), MARBLE, 7)
        k.box((0.16, 0.06, 0.07), (x, y, 1.17), MARBLE)
    k.box((1.6, 1.32, 0.07), (0, -0.1, 1.24), WOOD)
    for x in (-0.82, 0.82):
        k.box((0.26, 0.26, 1.02), (x, 0.52, 0.75), "#b89a68")
    scaffold(k, 2.0, 1.6, 1.1)
    return k


def terracotta():
    k = Kit(building=True)
    k.box((1.9, 2.1, 0.03), (0, 0, 0.015), "#8d6a48")
    for x in (-0.72, -0.24, 0.24, 0.72):
        k.box((0.1, 2.1, 0.22), (x, 0, 0.11), "#a07c50")
    guard = person("#a88a68", "bare", weapon="staff", stride=0, robe=True, skin="#a88a68", trousers="#a88a68")
    for i in range(18):
        k.stamp(guard, (i % 3 - 1) * 0.48 + (0.1 if i % 2 else -0.1), 0.85 - (i // 3) * 0.36, 0.02, scale=0.52)
    for x in (-0.1, 0.1):
        k.stamp(horse("#94805f", "#94805f", 0), x, -0.75, 0.02, scale=0.5)
    return k


def hanging():
    k = Kit(building=True)
    for i in range(4):
        size = 1.9 - i * 0.42
        k.box((size, size * 0.72, 0.3), (0, 0, 0.15 + i * 0.3), "#b08a58", 0.98)
        for j in range(5 - i):
            x = (j - (4 - i) / 2) * size / (5.4 - i)
            arch(k, 0.16, 0.2, (x, size * 0.36 + 0.004, i * 0.3 + 0.01))
            with k.at(0, 0, i * 0.3 + 0.3):
                tree(k, x, size * 0.31, 0.9 + 0.2 * (j % 2), "#577867" if j % 2 else "#4f6b4a")

    return k


def oracle():
    k = Kit(building=True)
    k.lathe([(0.8, 0), (0.8, 0.06), (0.72, 0.06), (0.72, 0.12), (0.64, 0.12), (0.64, 0.18)], (0, 0, 0), STONE, 24)
    for x, y, _ in ring(10, 0.52):
        k.lathe([(0.05, 0), (0.042, 0.66), (0.065, 0.72)], (x, y, 0.18), MARBLE, 8)
    k.lathe([(0.34, 0), (0.34, 0.7)], (0, 0, 0.18), "#b89a68", 18)
    k.lathe([(0.62, 0), (0.62, 0.1), (0.4, 0.24), (0.02, 0.36)], (0, 0, 0.9), TILE, 24)
    k.lathe([(0.04, 0), (0.06, 0.3), (0.16, 0.36), (0.14, 0.4)], (0, 0.98, 0), BRONZE, 10, 0.8)
    with k.move(FLAME, (0, 0.98, 0.4), 0, 0.5):
        k.lathe([(0.02, 0), (0.1, 0.08), (0.01, 0.32)], (0, 0.98, 0.4), "#d9822b", 7)
    return k


MODELS = {"colosseum": colosseum, "pantheon": pantheon, "aqueduct": aqueduct, "obelisk": obelisk, "abusimbel": abusimbel, "ishtar": ishtar, "apadana": apadana, "terracotta": terracotta, "hanging": hanging, "oracle": oracle}
