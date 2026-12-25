import math

from beings import BLUE, DARK, GOLD, GREEN, LINEN, OCHRE, RED, WOOD
from kit import CLOTH, Kit
from masonry import arch, onion, ring, stairs, sweep, tree
from places import MARBLE, SAND, SLATE, STONE, TILE, gable

ROCK, ROSE, CELADON = "#8b4a2f", "#b57f58", "#577867"


def lalibela():
    k = Kit(building=True)
    for x, y, w, d, tall in ((0, -0.78, 1.9, 0.26, 0.55), (0, 0.78, 1.9, 0.26, 0.14), (-0.82, 0, 0.26, 1.4, 0.4), (0.82, 0, 0.26, 1.4, 0.4)):
        k.box((w, d, tall), (x, y, tall / 2), ROSE, 0.96)
    with k.at(0, 0, 0):
        k.box((1.02, 0.42, 0.08), (0, 0, 0.04), ROCK)
        k.box((0.42, 1.02, 0.08), (0, 0, 0.04), ROCK)
        for z, size, height in ((0.08, 0.94, 0.3), (0.38, 0.9, 0.28), (0.66, 0.86, 0.26)):
            k.box((size, size * 0.38, height), (0, 0, z + height / 2), ROCK)
            k.box((size * 0.38, size, height), (0, 0, z + height / 2), ROCK)
            k.box((size + 0.05, size * 0.38 + 0.05, 0.03), (0, 0, z + height), ROSE)
            k.box((size * 0.38 + 0.05, size + 0.05, 0.03), (0, 0, z + height), ROSE)
        for scale in (1.0, 0.68, 0.36):
            k.box((0.84 * scale, 0.32 * scale, 0.03), (0, 0, 0.95 + (1 - scale) * 0.03), ROSE)
            k.box((0.32 * scale, 0.84 * scale, 0.03), (0, 0, 0.95 + (1 - scale) * 0.03), ROSE)
    for yaw in (0, math.pi / 2, math.pi, -math.pi / 2):
        with k.at(yaw=yaw):
            arch(k, 0.1, 0.26, (0, 0.47, 0.09), DARK)
            for z in (0.45, 0.72):
                k.box((0.07, 0.02, 0.1), (0, 0.45, z), DARK)
    return k


def petra():
    k = Kit(building=True)
    k.prism([(-1.05, 0), (1.05, 0), (1.0, 0.9), (0.78, 1.72), (0.3, 1.9), (-0.2, 1.8), (-0.7, 1.95), (-1.0, 1.1)], 0.7, (0, -0.32, 0), ROCK)
    for x, tall in ((-1.0, 1.2), (1.02, 0.95)):
        k.box((0.4, 0.95, tall), (x, 0, tall / 2), ROSE, 0.7)
    k.box((1.3, 0.24, 0.1), (0, 0.12, 0.05), ROSE)
    k.box((1.16, 0.1, 0.62), (0, 0.06, 0.4), ROSE)
    k.box((0.24, 0.04, 0.44), (0, 0.12, 0.32), DARK)
    for i in range(6):
        k.lathe([(0.055, 0), (0.042, 0.04), (0.038, 0.52), (0.062, 0.6)], (-0.5 + i * 0.2, 0.18, 0.1), SAND, 9)
    k.box((1.22, 0.24, 0.08), (0, 0.13, 0.74), SAND)
    gable(k, 0.72, 0.2, 0.15, (0, 0.13, 0.78), SAND)
    for x in (-0.42, 0.42):
        k.box((0.28, 0.16, 0.42), (x, 0.1, 1.12), ROSE)
        for side in (-0.11, 0.11):
            k.lathe([(0.03, 0), (0.028, 0.38), (0.04, 0.42)], (x + side, 0.19, 0.92), SAND, 8)
        k.prism([(-0.17, 0), (0.17, 0), (0.17 if x < 0 else -0.17, 0.17)], 0.18, (x, 0.12, 1.34), SAND)
    k.lathe([(0.15, 0), (0.15, 0.42), (0.21, 0.46), (0.03, 0.7), (0.05, 0.74), (0.065, 0.82), (0.02, 0.9)], (0, 0.13, 0.92), SAND, 14)
    for i in range(5):
        a = math.pi * (i + 0.5) / 5
        k.lathe([(0.024, 0), (0.022, 0.4)], (math.cos(a) * 0.17, 0.13 + math.sin(a) * 0.12, 0.93), ROSE, 6)
    return k


def potala():
    k = Kit(building=True)
    k.lathe([(1.15, 0), (1.02, 0.18), (0.82, 0.42), (0.7, 0.5)], (0, -0.05, 0), "#7a6a4c", 11)
    k.box((1.75, 0.62, 0.62), (0, 0.0, 0.62), LINEN, 0.92)
    for x, w, h in ((-0.6, 0.5, 0.42), (0.58, 0.55, 0.36)):
        k.box((w, 0.52, h), (x, 0, 0.92 + h / 2), LINEN, 0.94)
        k.box((w * 0.98, 0.52, 0.05), (x, 0, 0.92 + h), TILE)
    k.box((0.72, 0.6, 0.86), (0, 0, 1.28), RED, 0.94)
    k.box((0.7, 0.58, 0.06), (0, 0, 1.71), DARK)
    for i in range(3):
        sweep(k, 0.2, 0.18, (-0.2 + i * 0.2, 0, 1.73), GOLD, 0.24)
    for z, span, y in ((0.52, 1.5, 0.31), (0.68, 1.45, 0.305), (0.84, 1.4, 0.3)):
        for i in range(11):
            k.box((0.045, 0.02, 0.075), ((i / 10 - 0.5) * span, y, z), DARK)
    for z in (1.06, 1.22, 1.38, 1.54):
        for i in range(5):
            k.box((0.05, 0.02, 0.07), (-0.22 + i * 0.11, 0.292, z), GOLD)
    for side in (-1, 1):
        k.prism([(0, 0.02), (side * 0.75, 0.02), (side * 0.75, 0.1), (0, 0.52)], 0.09, (0.06 * side, 0.42, 0), LINEN)
        k.prism([(0, 0.02), (side * 0.5, 0.02), (side * 0.5, 0.26), (0, 0.32)], 0.08, (0.2 * side, 0.6, 0), LINEN)
    return k


def himeji():
    k = Kit(building=True)
    k.box((1.75, 1.5, 0.34), (0, 0, 0.17), STONE, 0.86)
    k.box((0.92, 0.84, 0.36), (0, 0, 0.5), STONE, 0.84)
    size, z = 0.86, 0.66
    for level in range(4):
        k.box((size * 0.86, size * 0.78, 0.22), (0, 0, z + 0.11), LINEN)
        for i in range(4):
            k.box((0.05, 0.02, 0.08), ((i / 3 - 0.5) * size * 0.6, size * 0.395, z + 0.12), DARK)
        sweep(k, size * 0.84, size * 0.78, (0, 0, z + 0.2), SLATE, 0.16)
        if level in (0, 2):
            k.prism([(-size * 0.2, 0), (size * 0.2, 0), (0, size * 0.2)], size * 0.86, (0, 0, z + 0.25), SLATE)
        z += 0.31
        size *= 0.82
    gable(k, size * 0.95, size * 1.1, 0.2, (0, 0, z - 0.05), SLATE)
    for side in (-1, 1):
        k.ball((0.03, 0.05, 0.05), (0, side * size * 0.5, z + 0.18), GOLD, 1, metal=0.9)
    for x, y in ((-0.66, 0.5), (0.66, -0.5), (0.66, 0.5)):
        k.box((0.3, 0.3, 0.26), (x, y, 0.46), LINEN)
        sweep(k, 0.32, 0.32, (x, y, 0.58), SLATE, 0.2)
    for a, b in (((-0.66, 0.5), (0.66, 0.5)), ((0.66, 0.5), (0.66, -0.5))):
        k.box((abs(b[0] - a[0]) + 0.08, abs(b[1] - a[1]) + 0.08, 0.13), ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.4), LINEN)
    for x, y in ((-0.6, -0.4), (-0.45, -0.62), (0.98, 0.1), (-0.98, 0.3), (0.3, 0.92)):
        k.tube([(x, y, 0), (x, y, 0.45)], 0.02, WOOD, 5)
        k.ball((0.17, 0.16, 0.11), (x, y, 0.5), "#c97555", 1)
    return k


def gyeongbok():
    k = Kit(building=True)
    k.box((1.8, 1.4, 0.12), (0, 0, 0.06), STONE)
    k.box((1.42, 1.06, 0.12), (0, 0, 0.18), STONE)
    stairs(k, 0.34, 0.34, 0.24, (0, 0.52, 0), MARBLE)
    z = 0.24
    for width, depth, height in ((1.05, 0.72, 0.34), (0.76, 0.5, 0.24)):
        k.box((width * 0.86, depth * 0.8, height), (0, 0, z + height / 2), RED)
        for i in range(6):
            k.lathe([(0.026, 0), (0.024, height)], ((i / 5 - 0.5) * width * 0.92, depth * 0.46, z), TILE, 7)
        k.box((width * 1.02, depth * 1.04, 0.05), (0, 0, z + height), CELADON)
        sweep(k, width * 0.98, depth * 1.05, (0, 0, z + height + 0.02), SLATE, 0.24)
        z += height + 0.15
    k.box((0.44, 0.05, 0.05), (0, 0, z + 0.05), LINEN)
    for x, y, tall in ((-0.92, -0.45, 1.1), (-0.72, -0.6, 0.9), (0.92, -0.5, 1.0)):
        tree(k, x, y, tall)
    for a, b in (((-0.95, 0.74), (-0.3, 0.74)), ((0.3, 0.74), (0.95, 0.74))):
        k.box((b[0] - a[0], 0.07, 0.16), ((a[0] + b[0]) / 2, a[1], 0.08), STONE)
        k.prism([(-0.07, 0), (0.07, 0), (0, 0.06)], 0.65, ((a[0] + b[0]) / 2, a[1], 0.16), SLATE, (0, 0, math.pi / 2))
    return k


def basil():
    k = Kit(building=True)
    k.box((1.5, 1.35, 0.18), (0, 0, 0.09), LINEN)
    for i in range(7):
        arch(k, 0.12, 0.13, (-0.6 + i * 0.2, 0.68, 0.02), DARK)
    k.box((1.3, 1.15, 0.1), (0, 0, 0.23), RED)
    k.lathe([(0.24, 0), (0.24, 0.55), (0.29, 0.58), (0.2, 0.66), (0.08, 1.18), (0.08, 1.26)], (0, 0, 0.28), RED, 8)
    onion(k, 0, 0, 1.52, 0.085, GOLD, 10)
    tones = [(GREEN, OCHRE), (BLUE, LINEN), (RED, GREEN), (OCHRE, BLUE), (GREEN, LINEN), (BLUE, OCHRE), (RED, LINEN), (GREEN, RED)]
    for (x, y, _), (first, second), i in zip(ring(8, 0.5, 0.92, math.pi / 8), tones, range(8)):
        tall = 0.62 if i % 2 else 0.42
        k.lathe([(0.15, 0), (0.15, tall * 0.55), (0.18, tall * 0.6), (0.1, tall * 0.74), (0.1, tall)], (x, y, 0.28), RED if i % 2 else LINEN, 8)
        onion(k, x, y, 0.28 + tall, 0.14, first, 12)
        for step in range(6):
            a = step * math.tau / 6
            k.tube([(x + math.cos(a + t * 0.5) * r, y + math.sin(a + t * 0.5) * r, 0.28 + tall + z) for t, r, z in ((0, 0.142, 0.05), (1, 0.137, 0.13), (2, 0.076, 0.21))], [0.012, 0.014, 0.006], second, 4)
    k.box((0.2, 0.2, 0.5), (0.72, -0.5, 0.25), LINEN)
    k.cone(0.15, 0.01, 0.42, (0.72, -0.5, 0.5), GREEN, 8)
    stairs(k, 0.26, 0.3, 0.2, (-0.5, 0.66, 0), STONE)
    return k


def triumph():
    k = Kit(building=True)
    k.box((1.35, 0.85, 0.07), (0, 0, 0.035), STONE)
    for x in (-0.38, 0.38):
        k.box((0.34, 0.52, 0.78), (x, 0, 0.46), MARBLE)
        k.box((0.2, 0.06, 0.28), (x, 0.28, 0.42), STONE)
        k.sculpt([[((x - 0.05, 0.31, 0.34), 0.05), ((x + 0.04, 0.31, 0.56), 0.04)]], MARBLE, 0.03, 90)
    k.prism([(-0.55, 0.0), (-0.21, 0.0), *[(-math.cos(math.pi * i / 8) * 0.21, math.sin(math.pi * i / 8) * 0.21) for i in range(9)], (0.21, 0), (0.55, 0.0), (0.55, 0.34), (-0.55, 0.34)], 0.52, (0, 0, 0.84), MARBLE)
    k.box((1.2, 0.62, 0.05), (0, 0, 1.2), STONE)
    k.box((1.1, 0.52, 0.2), (0, 0, 1.31), MARBLE)
    k.box((1.16, 0.58, 0.04), (0, 0, 1.42), STONE)
    for i in range(9):
        k.ball(0.028, (-0.46 + i * 0.115, 0.27, 1.31), STONE, 1)
    for i, color in enumerate((BLUE, LINEN, RED)):
        with k.move(CLOTH, (0, 0, 0.62), 0, 0.1):
            k.sheet(lambda u, v, i=i: (-0.12 + (i + u) * 0.08, 0.02 * math.sin(v * 5), 0.95 - v * 0.42), 1, 4, color, 0.01)
    for x in (-0.82, 0.82):
        for y in (-0.3, 0.35):
            tree(k, x, y, 0.95)
    return k


MODELS = {
    "lalibela": lalibela,
    "petra": petra,
    "potala": potala,
    "himeji": himeji,
    "gyeongbok": gyeongbok,
    "basil": basil,
    "triumph": triumph,
}
