import math

from beings import BRONZE, DARK, GOLD, WOOD
from kit import Kit
from masonry import palm, ring, stairs, sweep
from places import MARBLE, SLATE, STONE


def marae():
    k = Kit(building=True)
    k.box((1.8, 1.3, 0.12), (0, 0, 0.06), "#81766a")
    for i, size in enumerate((0.9, 0.66, 0.42)):
        k.box((size, 0.36 - i * 0.06, 0.16), (0, -0.44, 0.2 + i * 0.16), "#a39a88", 0.95)
    for i in range(7):
        k.box((0.1, 0.05, 0.3 + 0.1 * math.sin(i * 2)), (-0.75 + i * 0.25, -0.1, 0.26), "#a39a88", 0.8)
    for x in (-0.6, 0.6):
        k.tube([(x, 0.3, 0.12), (x, 0.3, 0.7)], 0.04, WOOD, 6)
        k.ball((0.07, 0.07, 0.1), (x, 0.32, 0.76), "#875132", 1)
    for i in range(5):
        palm(k, -1.05 + i * 0.52, -0.82 if i % 2 else 0.9, 1.0, i)
    return k


def pueblo():
    k = Kit(building=True)
    k.prism([(-1.2, 0), (1.2, 0), (1.25, 1.0), (0.9, 1.2), (-1.0, 1.24), (-1.25, 0.9)], 0.3, (0, -0.72, 0), "#b57f58")
    k.box((2.4, 0.7, 0.16), (0, -0.42, 1.1), "#b57f58")
    for i in range(14):
        x, level = (i % 7 - 3) * 0.29, i // 7
        height = 0.26 + 0.12 * math.sin(i * 2.7)
        k.box((0.27, 0.27, height), (x, -0.32 + (1 - level) * 0.28, height / 2 + 0.05), "#c9a26a")
        k.box((0.07, 0.01, 0.1), (x, -0.18 + (1 - level) * 0.28, height * 0.62), DARK)
    k.lathe([(0.14, 0), (0.11, 0.72)], (0.5, -0.4, 0.05), "#c9a26a", 12)
    for x in (-0.6, 0.1):
        k.lathe([(0.2, 0), (0.2, 0.04), (0.15, 0.04), (0.15, 0.0)], (x, 0.42, 0.02), "#a07c50", 16)
        k.tube([(x, 0.42, 0), (x + 0.05, 0.42, 0.26)], 0.012, WOOD, 4)
    return k


def sungate():
    k = Kit(building=True)
    k.box((2.0, 1.3, 0.1), (0, 0, 0.05), "#a39a88")
    for side in (-1, 1):
        k.box((0.52, 0.26, 0.9), (side * 0.48, 0, 0.55), "#81766a")
        k.box((0.12, 0.02, 0.22), (side * 0.5, 0.135, 0.5), "#4a4037")
    k.box((1.48, 0.26, 0.4), (0, 0, 1.2), "#81766a")
    k.box((0.2, 0.05, 0.28), (0, 0.14, 1.2), "#cfc1a0")
    for x, z, _ in ring(12, 0.17):
        k.box((0.025, 0.03, 0.09), (x, 0.14, 1.26 + z), GOLD, metal=0.6, rot=(0, math.pi / 2 - math.atan2(z, x), 0))
    for row in range(3):
        for i in range(8):
            if abs(i - 3.5) > 1:
                k.box((0.09, 0.03, 0.07), (-0.6 + i * 0.172, 0.135, 1.08 + row * 0.11), "#a39a88")
    stairs(k, 0.6, 0.3, 0.1, (0, 0.65, 0), "#a39a88", steps=2)
    return k


def bell():
    k = Kit(building=True)
    k.box((1.1, 1.1, 0.12), (0, 0, 0.06), STONE)
    for x in (-0.4, 0.4):
        for y in (-0.4, 0.4):
            k.box((0.09, 0.09, 1.0), (x, y, 0.6), "#7c2a20", 0.94)
    k.lathe([(0.27, 0), (0.24, 0.05), (0.2, 0.4), (0.12, 0.52), (0.02, 0.56)], (0, 0, 0.42), BRONZE, 18, 0.8)
    k.box((0.95, 0.08, 0.08), (0, 0, 1.06), "#7c2a20")
    sweep(k, 1.2, 1.2, (0, 0, 1.1), SLATE, 0.2)
    k.lathe([(0.04, 0), (0.05, 0.06), (0.01, 0.12)], (0, 0, 1.46), GOLD, 8, 0.9)
    k.lathe([(0.05, 0), (0.05, 0.5)], (0.75, 0, 0.62), WOOD, 8, rot=(0, -math.pi / 2, 0))
    k.box((0.1, 0.1, 0.02), (0, 0.5, 0.13), MARBLE)
    return k


MODELS = {"marae": marae, "pueblo": pueblo, "sungate": sungate, "bell": bell}
