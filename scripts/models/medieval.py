import math

from antiquity import scaffold
from beings import DARK, GOLD, LINEN, RED, WOOD
from kit import SMOKE, Kit
from masonry import arch, palm, ring, sweep, tree
from places import (
    MARBLE,
    PLASTER,
    SLATE,
    STONE,
    gable,
    house,
)
from sanctuaries import dome, minaret


def hagiasophia(minarets=False):
    k = Kit(building=True)
    k.box((1.5, 1.5, 0.42), (0, 0, 0.21), "#c98f6a")
    k.box((0.98, 1.2, 0.3), (0, 0, 0.56), "#c98f6a")
    for side in (-1, 1):
        k.box((0.18, 0.4, 0.92), (side * 0.52, 0.0, 0.46), "#b57f58", 0.85)
        for y in (-0.44, 0.44):
            k.box((0.3, 0.16, 0.6), (side * 0.68, y, 0.3), "#b57f58", 0.7)
        with k.at(0, side * 0.46, 0.62):
            dome(k, (0, 0, 0), 0.4, "#7d8a86", False)
    k.lathe([(0.47, 0), (0.47, 0.14)], (0, 0, 0.72), PLASTER, 22)
    for x, y, a in ring(16, 0.472):
        arch(k, 0.05, 0.1, (x, y, 0.74), yaw=a + math.pi / 2)
    dome(k, (0, 0, 0.86), 0.46, "#7d8a86")
    for i in range(5):
        arch(k, 0.13, 0.26, (-0.5 + i * 0.25, 0.753, 0))
    if minarets:
        for x, y in ((-0.88, 0.82), (0.88, 0.82), (-0.88, -0.82), (0.88, -0.82)):
            minaret(k, x, y, 1.72)
    else:
        scaffold(k, 1.7, 1.7, 1.2)
    return k


def kaaba():
    k = Kit(building=True)
    k.box((2.0, 1.8, 0.04), (0, 0, 0.02), LINEN)
    k.box((0.44, 0.38, 0.46), (0, 0, 0.27), "#1c1713")
    k.box((0.446, 0.386, 0.06), (0, 0, 0.4), GOLD, metal=0.7)
    for i in range(44):
        side, t = i % 4, (i // 4 + 0.5) / 11 - 0.5
        x, y = ((t * 1.96, 0.88), (t * 1.96, -0.88), (0.98, t * 1.72), (-0.98, t * 1.72))[side]
        k.lathe([(0.026, 0), (0.022, 0.22)], (x, y, 0.04), MARBLE, 6)
    for side in (-1, 1):
        k.box((2.06, 0.12, 0.06), (0, side * 0.88, 0.29), PLASTER)
        k.box((0.12, 1.86, 0.06), (side * 0.98, 0, 0.29), PLASTER)
        minaret(k, side * 0.98, 0.88, 0.95)
    for i in range(26):
        a, r = i * 2.4, 0.42 + 0.02 * i
        if r < 0.9:
            k.cone(0.022, 0.012, 0.09, (math.cos(a) * r, math.sin(a) * r * 0.86, 0.04), LINEN if i % 4 else "#a3412a", 5)
    return k


def lotus(k, x, y, z, radius, height, color="#94805f"):
    k.lathe([(radius, 0), (radius * 0.98, height * 0.3), (radius * 0.8, height * 0.62), (radius * 0.45, height * 0.88), (0.01, height)], (x, y, z), color, 10, crease=50)


def angkor():
    k = Kit(building=True)
    k.box((2.2, 2.0, 0.03), (0, 0, 0.015), "#577867")
    for size, z, height in ((1.8, 0.03, 0.14), (1.3, 0.17, 0.18), (0.8, 0.35, 0.24)):
        k.box((size, size * 0.9, height), (0, 0, z + height / 2), "#8a8272", 0.97)
        for side in (-1, 1):
            gable(k, 0.12, size * 0.88, 0.07, (side * size * 0.46, 0, z + height), "#6d6457")
    for x in (-0.58, 0.58):
        for y in (-0.52, 0.52):
            lotus(k, x, y, 0.35, 0.12, 0.42)
    for x in (-0.3, 0.3):
        for y in (-0.27, 0.27):
            lotus(k, x, y, 0.59, 0.11, 0.5)
    lotus(k, 0, 0, 0.59, 0.17, 0.86)
    k.box((0.2, 1.3, 0.05), (0, 1.3, 0.03), "#a39a88")
    for i in range(4):
        palm(k, -1 + 0.66 * i, 1.12, 0.6, i)
    scaffold(k, 1.4, 1.3, 1.1)
    return k


def borobudur():
    k = Kit(building=True)
    for i in range(5):
        size = 2.0 - i * 0.24
        k.box((size, size, 0.12), (0, 0, 0.06 + i * 0.12), "#81766a", 0.98)
        for turn in range(4):
            with k.at(yaw=turn * math.pi / 2):
                for j in range(-2, 3):
                    k.cone(0.03, 0.008, 0.08, (j * size * 0.2, size * 0.47, 0.12 + i * 0.12), "#a39a88", 6)
    for level, (count, radius) in enumerate(((16, 0.42), (10, 0.29), (6, 0.17))):
        k.lathe([(radius + 0.07, 0), (radius + 0.07, 0.05)], (0, 0, 0.6 + level * 0.05), "#81766a", 24)
        for x, y, _ in ring(count, radius):
            k.lathe([(0.045, 0), (0.05, 0.03), (0.03, 0.08), (0.006, 0.13)], (x, y, 0.65 + level * 0.05), "#a39a88", 7)
    k.lathe([(0.13, 0), (0.14, 0.1), (0.07, 0.22), (0.02, 0.26), (0.01, 0.44)], (0, 0, 0.75), "#a39a88", 14)
    return k


def zimbabwe():
    k = Kit(building=True)
    for i in range(26):
        a = 0.3 + i * (math.tau - 0.5) / 26
        r = 1.0 + 0.08 * math.sin(a * 3)
        k.box((0.27, 0.15, 0.46 + 0.04 * math.sin(i)), (math.cos(a) * r, math.sin(a) * r * 0.8, 0.23), "#8a8272", 0.92, (0, 0, a + math.pi / 2))
    k.lathe([(0.17, 0), (0.15, 0.4), (0.11, 0.78), (0.02, 0.84)], (0.5, -0.32, 0), "#a39a88", 14)
    for x, y, size in ((-0.35, 0.1, 0.23), (0.1, 0.3, 0.2), (-0.1, -0.35, 0.19), (-0.62, -0.18, 0.16)):
        k.lathe([(size, 0), (size * 0.97, size * 0.9)], (x, y, 0), "#a07a4c", 12)
        k.cone(size * 1.35, 0.02, size * 1.15, (x, y, size * 0.82), "#8b7142", 12)
    return k


def todaiji():
    k = Kit(building=True)
    k.box((1.9, 1.3, 0.12), (0, 0, 0.06), STONE)
    k.box((1.3, 0.8, 0.46), (0, 0, 0.35), LINEN)
    for i in range(8):
        k.lathe([(0.03, 0), (0.03, 0.46)], (-0.65 + i * 0.186, 0.43, 0.12), RED, 6)
    sweep(k, 1.6, 1.1, (0, 0, 0.56), SLATE, 0.1)
    k.box((1.0, 0.56, 0.24), (0, 0, 0.78), LINEN)
    sweep(k, 1.34, 0.94, (0, 0, 0.88), SLATE, 0.2)
    k.box((0.84, 0.06, 0.05), (0, 0, 1.17), SLATE)
    for side in (-1, 1):
        k.prism([(0, 0), (side * 0.08, 0.02), (side * 0.03, 0.16)], 0.03, (side * 0.4, 0, 1.17), GOLD, metal=0.8)
        tree(k, side * 0.98, 0.55, 0.9)
    k.lathe([(0.06, 0), (0.03, 0.1), (0.09, 0.2), (0.03, 0.32)], (0, 0.82, 0), "#4a4037", 8)
    return k


def mound():
    k = Kit(building=True)
    for size, z, height in ((2.0, 0, 0.28), (1.3, 0.28, 0.26), (0.7, 0.54, 0.16)):
        k.box((size, size * 0.8, height), (0, 0, z + height / 2), "#6d7a48", 0.84)
    k.box((0.24, 1.0, 0.04), (0, 0.62, 0.34), "#a07a4c", rot=(-0.52, 0, 0))
    house(k, 0, 0, 0.42, 0.3, 0.2, "#a07a4c", "#8b7142")
    with k.at(0, 0, 0.7):
        house(k, 0, 0, 0.42, 0.3, 0.2, "#a07a4c", "#8b7142")
    for i in range(9):
        a = 0.6 + i * 0.6
        house(k, math.cos(a) * 1.2, math.sin(a) * 1.05, 0.2, 0.17, 0.12, "#a07a4c", "#8b7142", a)
    return k


def longhouse():
    k = Kit(building=True)
    for x, y, size, yaw in ((0, 0, 1.0, 0.2), (-0.85, 0.55, 0.62, 1.2), (0.85, 0.5, 0.58, -0.8)):
        with k.at(x, y, 0, yaw=yaw, scale=size):
            k.prism([(-0.36, 0), (0.36, 0), (0.3, 0.18), (0.0, 0.52), (-0.3, 0.18)], 1.7, (0, 0, 0), "#6d7a48")
            k.box((0.5, 1.74, 0.16), (0, 0, 0.08), WOOD)
            for side in (-1, 1):
                k.tube([(side * 0.12, 0.88, 0.62), (-side * 0.3, 0.88, 0.16)], 0.018, WOOD, 4)
            k.box((0.16, 0.02, 0.28), (0, 0.875, 0.14), DARK)
            for i in range(3):
                with k.move(SMOKE, (0, 0, 0.5), i / 3 + x, 0.7):
                    k.ball(0.08, (0, 0, 0.5), "#a39a88", 1)
    for i in range(6):
        k.box((0.03, 0.03, 0.2), (-1.1 + i * 0.44, 1.05, 0.1), WOOD)
    k.box((2.3, 0.02, 0.03), (0, 1.05, 0.15), WOOD)
    return k


def cliffbuddha():
    k = Kit(building=True)
    k.prism([(-1.3, 0), (1.3, 0), (1.2, 0.95), (0.7, 1.4), (0.1, 1.5), (-0.6, 1.36), (-1.2, 0.9)], 0.7, (0, -0.3, 0), "#b08a58")
    k.prism([(-0.27, 0), (0.27, 0), (0.27, 0.95), (0.14, 1.2), (-0.14, 1.2), (-0.27, 0.95)], 0.05, (0, 0.05, 0), "#4a3527")
    k.lathe([(0.2, 0), (0.17, 0.3), (0.2, 0.62), (0.07, 0.76)], (0, 0.1, 0), "#c9a26a", 12)
    k.ball((0.09, 0.09, 0.12), (0, 0.13, 0.86), "#c9a26a", 2)
    k.ball(0.04, (0, 0.12, 0.99), "#a07c50", 1)
    for i in range(10):
        x = (-1.05 + i * 0.16) if i < 5 else (0.4 + (i - 5) * 0.16)
        arch(k, 0.1, 0.16, (x, 0.056, 0.2 + 0.3 * (i % 3)))
    k.box((0.5, 0.06, 0.02), (-0.72, 0.09, 0.47), WOOD)
    k.box((0.5, 0.06, 0.02), (0.72, 0.09, 0.47), WOOD)
    return k


MODELS = {"hagiasophia": hagiasophia, "ayasofya": lambda: hagiasophia(True), "kaaba": kaaba, "angkor": angkor, "borobudur": borobudur, "zimbabwe": zimbabwe, "todaiji": todaiji, "mound": mound, "longhouse": longhouse, "cliffbuddha": cliffbuddha}
