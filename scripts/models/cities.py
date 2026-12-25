import math

from beings import LINEN, OCHRE, RED, WOOD
from farcities import altepetl, boulevard, colonia, ksour, llacta, metropolis, millcity, nagara
from kit import Kit
from layout import lattice, noise, walled
from masonry import arch, cypress, hall, palm, sweep, tree
from places import (
    MARBLE,
    MUD,
    PLASTER,
    SAND,
    SLATE,
    STONE,
    TILE,
    gable,
    house,
    tower,
)
from sanctuaries import dome, minaret

CORAL = "#d8c7a0"


def sumer(seed):
    k = Kit(building=True)
    for i, x, y in lattice(6, 5, 0.3):
        if abs(x) < 0.32 and abs(y) < 0.35:
            continue
        house(k, x + noise(i, seed) * 0.06, y, 0.25, 0.27, 0.14 + 0.14 * noise(i, seed + 1), MUD if i % 3 else SAND, flat=True, yaw=0.1 * noise(i, seed + 2))
    for i, size in enumerate((0.62, 0.42, 0.24)):
        k.box((size, size, 0.2), (0, 0, 0.1 + i * 0.2), "#b08a58", 0.93)
    k.box((0.14, 0.42, 0.04), (0, 0.42, 0.18), SAND, rot=(-0.6, 0, 0))
    walled(k, [(-1.02, -0.84), (1.02, -0.84), (1.02, 0.84), (-1.02, 0.84)], 0.2, MUD)
    for i in range(3):
        palm(k, -1.18 + i * 1.14, 1.05, 0.8, i)
    return k


def polis(seed):
    k = Kit(building=True)
    k.sculpt([[((-0.2, -0.3, 0.05), 0.42), ((0.2, -0.32, 0.05), 0.4)]], "#94856a", 0.06, 220)
    with k.at(0, -0.3, 0.36, yaw=0.2, scale=0.3):
        k.box((1.7, 2.1, 0.12), (0, 0, 0.06), STONE)
        for i in range(12):
            k.lathe([(0.09, 0), (0.07, 0.8)], (-0.65 if i < 6 else 0.65, -0.85 + (i % 6) * 0.34, 0.12), MARBLE, 6)
        k.box((0.8, 1.4, 0.75), (0, 0, 0.5), "#b89a68")
        gable(k, 1.6, 2.0, 0.42, (0, 0, 0.92), TILE)
    for i in range(20):
        a, r = i * 2.4 + seed, 0.62 + 0.06 * (i % 6)
        house(k, math.cos(a) * r, math.sin(a) * r - 0.1, 0.17, 0.22, 0.15 + noise(i, seed) * 0.06, MARBLE, TILE, a)
    for i in range(4):
        cypress(k, 0.95 * math.cos(i * 1.7 + seed), 0.9 * math.sin(i * 1.7 + seed), 0.7)
    return k


def castrum(seed):
    k = Kit(building=True)
    for i, x, y in lattice(6, 6, 0.27):
        if abs(x) < 0.2 and abs(y) < 0.2:
            continue
        house(k, x * 1.12, y * 1.12, 0.2, 0.22, 0.13 + noise(i, seed) * 0.1, PLASTER if i % 4 else "#c9a26a", TILE, 0 if i % 2 else math.pi / 2)
    k.box((0.42, 0.5, 0.06), (0, 0, 0.03), STONE)
    for i in range(8):
        k.lathe([(0.02, 0), (0.017, 0.24)], (-0.15 if i < 4 else 0.15, -0.18 + (i % 4) * 0.12, 0.06), MARBLE, 6)
    k.box((0.2, 0.36, 0.24), (0, 0, 0.18), "#b89a68")
    gable(k, 0.4, 0.46, 0.13, (0, 0, 0.3), TILE)
    corners = [(-0.98, -0.98), (0.98, -0.98), (0.98, 0.98), (-0.98, 0.98)]
    walled(k, corners, 0.24, STONE, lambda at: tower(k, at[0], at[1], 0.1, 0.34, sides=8))
    for x, y, yaw in ((0, 0.98, 0), (0, -0.98, 0), (0.98, 0, math.pi / 2), (-0.98, 0, math.pi / 2)):
        with k.at(x, y, 0, yaw=yaw):
            k.box((0.3, 0.16, 0.38), (0, 0, 0.19), STONE)
            arch(k, 0.14, 0.26, (0, 0, 0), depth=0.18)
    return k


def medina(seed):
    k = Kit(building=True)
    for i, x, y in lattice(7, 6, 0.26):
        if abs(x - 0.13) < 0.3 and abs(y) < 0.25:
            continue
        house(k, x + noise(i, seed) * 0.08, y + noise(i, seed + 3) * 0.06, 0.23, 0.24, 0.12 + 0.2 * noise(i, seed + 1), [PLASTER, SAND, LINEN][i % 3], flat=True)
        if i % 9 == 2:
            dome(k, (x, y, 0.3), 0.07, "#e8dcc0", False)
    k.box((0.56, 0.48, 0.26), (0.13, 0, 0.13), PLASTER)
    dome(k, (0.13, -0.04, 0.26), 0.18, "#3d5b57")
    minaret(k, 0.44, 0.2, 0.95)
    points = [(math.cos(a) * 1.12, math.sin(a) * 0.98) for a in [i * math.tau / 8 for i in range(8)]]
    walled(k, points, 0.2, SAND, lambda at: tower(k, at[0], at[1], 0.075, 0.28, SAND, sides=8))
    for i in range(3):
        palm(k, 1.02 - i * 0.9, 1.05, 0.7, i + seed)
    return k


def changan(seed):
    k = Kit(building=True)
    for i, x, y in lattice(5, 5, 0.34):
        if abs(x) < 0.2 and y < -0.2:
            continue
        for dx, dy in ((-0.07, 0), (0.09, 0.02)):
            with k.at(x + dx, y + dy, 0, yaw=0 if i % 2 else math.pi / 2):
                k.box((0.13, 0.17, 0.1), (0, 0, 0.05), PLASTER)
                sweep(k, 0.2, 0.24, (0, 0, 0.1), SLATE, 0.16)
    hall(k, 0, -0.6, 0.5, 0.3, 0.2, RED, OCHRE, z=0.08)
    corners = [(-1, -0.98), (1, -0.98), (1, 0.98), (-1, 0.98)]

    def gate(at):
        k.box((0.2, 0.2, 0.3), (at[0], at[1], 0.15), "#8a8272")
        sweep(k, 0.3, 0.3, (at[0], at[1], 0.36), SLATE)

    walled(k, corners, 0.24, "#8a8272", gate)
    k.box((0.36, 0.2, 0.3), (0, 0.98, 0.15), "#8a8272")
    arch(k, 0.13, 0.2, (0, 0.98, 0), depth=0.22)
    k.box((0.3, 0.16, 0.12), (0, 0.98, 0.36), RED)
    sweep(k, 0.42, 0.28, (0, 0.98, 0.42), SLATE)
    return k


def edo(seed):
    k = Kit(building=True)
    for i, x, y in lattice(6, 5, 0.3):
        if x > 0.3 and y < -0.2:
            continue
        with k.at(x, y, 0, yaw=0 if (i + int(seed)) % 2 else math.pi / 2):
            k.box((0.17, 0.2, 0.11), (0, 0, 0.055), "#6b4a2c")
            k.box((0.175, 0.12, 0.06), (0, 0, 0.07), LINEN)
            sweep(k, 0.26, 0.28, (0, 0, 0.11), SLATE, 0.16)
    k.box((0.72, 0.6, 0.2), (0.62, -0.6, 0.1), STONE, 0.86)
    z, size = 0.2, 0.4
    for level in range(3):
        k.box((size, size * 0.86, 0.16), (0.62, -0.6, z + 0.08), LINEN)
        sweep(k, size * 1.25, size * 1.1, (0.62, -0.6, z + 0.15), SLATE, 0.2)
        z, size = z + 0.24, size * 0.76
    for i in range(5):
        tree(k, -0.95 + i * 0.42, 0.92, 0.7, "#c9694a" if i % 2 else "#4f6b4a")
    return k


def stonetown(seed):
    k = Kit(building=True)
    for i, x, y in lattice(6, 4, 0.31):
        height = 0.2 + 0.18 * noise(i, seed)
        house(k, x + noise(i, seed + 2) * 0.05, y - 0.2, 0.26, 0.26, height, CORAL if i % 4 else LINEN, flat=True)
        for turn in range(4):
            k.box((0.03, 0.03, 0.06), (x + (0.1 if turn % 2 else -0.1), y - 0.2 + (0.1 if turn > 1 else -0.1), height + 0.03), CORAL)
    dome(k, (0, -0.1, 0.42), 0.14, CORAL, False)
    k.box((0.36, 0.36, 0.42), (0, -0.1, 0.21), CORAL)
    k.box((1.9, 0.12, 0.06), (0, 0.62, 0.03), CORAL)
    for x in (-0.55, 0.5):
        k.prism([(-0.3, 0.02), (0.3, 0.02), (0.42, 0.14), (-0.38, 0.12)], 0.14, (x, 0.85, 0), WOOD)
        k.prism([(0, 0.1), (0.05, 0.62), (0.34, 0.2)], 0.012, (x - 0.1, 0.85, 0), LINEN)
    for i in range(4):
        palm(k, -1.05 + i * 0.68, -0.98, 0.9, i + seed)
    return k


FAMILIES = {"sumer": sumer, "polis": polis, "castrum": castrum, "medina": medina, "changan": changan, "edo": edo, "stonetown": stonetown, "altepetl": altepetl, "llacta": llacta, "colonia": colonia, "boulevard": boulevard, "millcity": millcity, "metropolis": metropolis, "nagara": nagara, "ksour": ksour}
MODELS = {name + suffix: (lambda make=make, seed=seed: make(seed)) for name, make in FAMILIES.items() for suffix, seed in (("", 1.0), ("b", 4.0))}
