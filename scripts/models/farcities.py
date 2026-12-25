import math

from beings import DARK, LINEN, RED, WOOD
from kit import SMOKE, Kit
from layout import lattice, noise, walled
from masonry import arch, palm, ring, tree
from places import (
    MUD,
    PLASTER,
    SAND,
    SLATE,
    STONE,
    TILE,
    gable,
    house,
    spire,
    tower,
)

CORAL = "#d8c7a0"


def altepetl(seed):
    k = Kit(building=True)
    k.box((2.1, 2.0, 0.03), (0, 0, 0.015), "#577867")
    k.box((0.98, 0.98, 0.08), (0, 0, 0.04), "#cfc2a4")
    for i in range(4):
        k.box((0.56 - i * 0.1, 0.5 - i * 0.09, 0.1), (0, -0.12, 0.13 + i * 0.1), "#aa9a78", 0.94)
    for x in (-0.07, 0.07):
        k.box((0.1, 0.1, 0.12), (x, -0.12, 0.54), RED)
        k.box((0.11, 0.42, 0.02), (x, 0.16, 0.28), "#cfc2a4", rot=(-0.95, 0, 0))
    for i in range(22):
        a, r = i * 2.4 + seed, 0.62 + 0.09 * (i % 5)
        x, y = math.cos(a) * r, math.sin(a) * r
        k.box((0.26, 0.2, 0.05), (x, y, 0.03), "#6d6a3e", rot=(0, 0, round(a) * math.pi / 2))
        if i % 2:
            house(k, x, y, 0.14, 0.14, 0.12, LINEN, "#8b7142", a)
        else:
            tree(k, x, y, 0.4)
    for yaw in (0, math.pi / 2):
        k.box((2.1, 0.07, 0.05), (0, 0, 0.035), "#cfc2a4", rot=(0, 0, yaw))
    return k


def llacta(seed):
    k = Kit(building=True)
    k.sculpt([[((-0.5, -0.7, 0.2), 0.5), ((0.1, -0.85, 0.7), 0.4)], [((0.55, -0.7, 0.2), 0.45), ((0.5, -0.8, 0.45), 0.3)]], "#6b7a58", 0.08, 380)
    for i in range(5):
        k.box((1.9 - i * 0.18, 0.34, 0.1 + i * 0.1), (0, 0.78 - i * 0.26, 0.05 + i * 0.05), "#8d8a5c" if i % 2 else "#a39a78")
    for i in range(9):
        x, row = (i % 5 - 2) * 0.32 + 0.08 * (i // 5), i // 5
        with k.at(x, -0.12 - row * 0.3, 0.44, yaw=0.0 if i % 3 else math.pi / 2):
            k.box((0.22, 0.16, 0.14), (0, 0, 0.07), "#a39a88", 0.94)
            gable(k, 0.26, 0.2, 0.17, (0, 0, 0.14), "#8b7142")
    return k


def colonia(seed):
    k = Kit(building=True)
    for i, x, y in lattice(6, 5, 0.32):
        if abs(x) < 0.2 and abs(y) < 0.4:
            continue
        house(k, x, y, 0.24, 0.2, 0.16 + noise(i, seed) * 0.06, [LINEN, "#d8b97e", "#c97555", PLASTER][i % 4], TILE, 0 if i % 2 else math.pi / 2)
    k.box((0.3, 0.42, 0.26), (0, -0.3, 0.13), LINEN)
    gable(k, 0.34, 0.44, 0.13, (0, -0.3, 0.26), TILE)
    for x in (-0.13, 0.13):
        spire(k, x, -0.06, 0.11, 0.44, TILE, LINEN)
    k.box((0.5, 0.36, 0.02), (0, 0.24, 0.01), SAND)
    for x in (-0.16, 0.16):
        tree(k, x, 0.24, 0.55)
    corners = [(math.cos(a) * 1.2, math.sin(a) * 1.05) for a in [i * math.tau / 5 + 0.3 for i in range(5)]]
    walled(k, corners, 0.14, STONE, lambda at: k.cone(0.16, 0.13, 0.2, (at[0], at[1], 0), STONE, 4))
    return k


def millcity(seed):
    k = Kit(building=True)
    for i, x, y in lattice(7, 4, 0.24):
        house(k, x, y * 1.5 + 0.1, 0.2, 0.28, 0.2, "#74432f" if i % 3 else "#7e4a35", SLATE, math.pi / 2)
    for index in range(3):
        x = -0.62 + index * 0.62
        k.box((0.4, 0.3, 0.42), (x, -0.86, 0.21), "#74432f")
        for i in range(4):
            k.box((0.05, 0.01, 0.08), (x - 0.14 + i * 0.09, -0.705, 0.28), "#d8b97e")
        k.lathe([(0.06, 0), (0.04, 0.95), (0.05, 0.98)], (x + 0.26, -0.86, 0), "#74432f", 9)
        for i in range(3):
            with k.move(SMOKE, (x + 0.26, -0.86, 0.98), i / 3 + index * 0.2, 0.9):
                k.ball(0.1, (x + 0.26, -0.86, 0.98), "#7d7467", 1)
    spire(k, 0.35, 0.55, 0.14, 0.6, SLATE)
    return k


def boulevard(seed):
    k = Kit(building=True)
    walls = ("#d8c6a0", "#cbb68c", "#dccfae")
    for i, x, y in lattice(7, 6, 0.27):
        if abs(x - y * 0.7) < 0.13 or math.hypot(x, y) < 0.34 or (x > 0.45 and y < -0.45):
            continue
        height = 0.2 + 0.06 * noise(i, seed)
        k.box((0.24, 0.22, height), (x, y, height / 2), walls[i % 3])
        k.box((0.26, 0.24, 0.02), (x, y, height), "#a8946c")
        k.box((0.22, 0.2, 0.08), (x, y, height + 0.05), SLATE, 0.78)
        for side in range(3):
            k.box((0.03, 0.01, 0.07), (x - 0.07 + side * 0.07, y - 0.113, height * 0.55), "#5f5038")
    k.box((0.42, 0.3, 0.26), (0, 0.02, 0.13), "#dccfae")
    for i in range(5):
        k.lathe([(0.02, 0), (0.017, 0.2)], (-0.16 + i * 0.08, -0.17, 0.02), "#efe4c6", 6)
    gable(k, 0.42, 0.12, 0.09, (0, -0.15, 0.24), "#c9b78e")
    k.lathe([(0.15, 0.26), (0.15, 0.32), (0.13, 0.4), (0.07, 0.46), (0.02, 0.48), (0.015, 0.55)], (0, 0.03, 0), "#6f8f7a", 12)
    k.box((0.5, 0.34, 0.16), (0.68, -0.66, 0.08), "#b98d62")
    arch(k, 0.36, 0.18, (0.68, -0.66, 0.16), "#8fa39a", math.pi / 2, 0.48)
    k.box((0.09, 0.09, 0.44), (0.4, -0.66, 0.22), "#cbb68c")
    k.cone(0.07, 0.0, 0.14, (0.4, -0.66, 0.51), SLATE, 4)
    spire(k, -0.62, 0.42 if seed < 2 else -0.4, 0.13, 0.62, SLATE)
    for i in range(9):
        along = -0.9 + i * 0.225
        if abs(along) > 0.36:
            tree(k, along * 0.72, along, 0.32)
    return k


def metropolis(seed):
    k = Kit(building=True)
    for i, x, y in lattice(6, 6, 0.28):
        core = max(0.0, 1 - math.hypot(x + 0.1, y) * 1.05)
        height = 0.14 + core * 1.3 * (0.45 + 0.55 * noise(i, seed))
        width = 0.2 - core * 0.03
        color = ["#a89a7c", "#81766a", "#cfc1a0", "#8199a8"][int(noise(i, seed + 5) * 4)]
        k.box((width, width, height), (x, y, height / 2), color)
        if height > 0.5:
            k.box((width * 0.66, width * 0.66, height * 0.24), (x, y, height * 1.1), color)
            k.cone(0.012, 0.003, 0.2, (x, y, height * 1.2), DARK, 4)
    for i in range(5):
        tree(k, -0.9 + i * 0.44, 0.98, 0.55)
    return k


def nagara(seed):
    k = Kit(building=True)
    for i, x, y in lattice(6, 5, 0.29):
        if abs(x) < 0.3 and abs(y) < 0.3:
            continue
        house(k, x, y, 0.22, 0.22, 0.14 + 0.14 * noise(i, seed), ["#c9a26a", "#b57f58", LINEN][i % 3], flat=True)
    k.box((0.52, 0.52, 0.1), (0, 0, 0.05), SAND)
    k.lathe([(0.2, 0), (0.19, 0.24), (0.15, 0.48), (0.08, 0.7), (0.09, 0.73), (0.02, 0.8)], (0, 0, 0.1), "#c98f5a", 12)
    k.box((0.24, 0.24, 0.22), (0, 0.26, 0.2), "#c98f5a")
    for x, y, _ in ring(4, 0.28, start=math.pi / 4):
        k.lathe([(0.06, 0), (0.055, 0.18), (0.01, 0.3)], (x, y, 0.1), "#c98f5a", 8)
    walled(k, [(-1, -0.86), (1, -0.86), (1, 0.86), (-1, 0.86)], 0.22, "#b57f58", lambda at: tower(k, at[0], at[1], 0.1, 0.32, "#b57f58", sides=8))
    for i in range(3):
        palm(k, -0.7 + i * 0.75, 1.02, 0.8, seed + i)
    return k


def ksour(seed):
    k = Kit(building=True)
    for i, x, y in lattice(6, 5, 0.3):
        height = 0.16 + 0.2 * noise(i, seed)
        k.box((0.27, 0.27, height), (x + 0.05 * noise(i, seed + 1), y, height / 2), MUD, 0.93)
        for cx in (-0.09, 0.09):
            k.cone(0.028, 0.01, 0.08, (x + cx, y + 0.08, height), MUD, 5)
    k.box((0.3, 0.3, 0.8), (0.1, 0, 0.4), MUD, 0.55)
    for level in range(1, 4):
        for side in (-1, 1):
            k.tube([(0.1 + side * 0.24, 0.05, level * 0.2), (0.1 - side * 0.24, 0.05, level * 0.2)], 0.011, WOOD, 4)
    for i in range(4):
        palm(k, -1 + i * 0.66, 0.98, 0.8, i)
    return k
