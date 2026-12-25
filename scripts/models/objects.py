import math

from beings import (
    BLUE,
    BRONZE,
    DARK,
    GOLD,
    GREEN,
    LEATHER,
    LINEN,
    OCHRE,
    RED,
    WOOD,
    person,
)
from kit import CLOTH, WHEEL, Kit
from masonry import palm, ring, stairs, sweep
from places import MARBLE, SAND, SLATE, STONE, house

PAPER = "#efe6cd"


def table(k, width=1.2, depth=0.8, height=0.5):
    k.box((width, depth, 0.06), (0, 0, height), WOOD)
    for x in (-1, 1):
        for y in (-1, 1):
            k.box((0.07, 0.07, height), (x * width * 0.44, y * depth * 0.42, height / 2), WOOD)


def chart():
    k = Kit(building=True)
    table(k, 1.5, 1.0)
    k.sheet(lambda u, v: ((u - 0.5) * 1.24, (v - 0.5) * 0.82, 0.545 + 0.012 * math.sin(u * 8)), 10, 2, PAPER, 0.004)
    for x, y, width, depth, color in ((-0.3, 0.12, 0.36, 0.22, "#94a98f"), (0.14, 0.08, 0.4, 0.3, "#b48c48"), (0.02, -0.2, 0.26, 0.2, "#b48c48"), (0.4, -0.2, 0.16, 0.1, "#94a98f")):
        k.ball((width / 2, depth / 2, 0.012), (x, y, 0.565), color, 2)
    for x, y, _ in ring(8, 0.09):
        k.box((0.012, 0.16, 0.004), (-0.4 + x * 0.4, -0.22 + y * 0.4, 0.572), RED, rot=(0, 0, math.atan2(y, x)))
    k.tube([(0.5, 0.3, 0.58), (0.42, 0.24, 0.8), (0.34, 0.3, 0.58)], 0.012, BRONZE, 5, 0.9)
    k.lathe([(0.1, 0), (0.1, 0.04), (0.07, 0.05)], (0.56, -0.28, 0.53), BRONZE, 14, 0.9)
    k.stamp(person(BLUE, "turban", robe=True, stride=0, strike=0.2), -0.2, -0.74, 0, scale=0.95)
    return k


def tablet():
    k = Kit(building=True)
    k.box((0.9, 0.6, 0.12), (0, 0, 0.06), STONE)
    with k.at(0, 0, 0.12, pitch=-0.22):
        k.box((0.72, 0.14, 0.94), (0, 0, 0.47), "#b57f58", 0.96, bevel=0.04)
        for row in range(9):
            for i in range(9):
                if (row * 7 + i * 3) % 5:
                    k.prism([(0, 0), (0.035, 0.01), (0.005, 0.03)], 0.012, (-0.3 + i * 0.07, 0.072, 0.1 + row * 0.09), DARK)
    k.lathe([(0.05, 0), (0.05, 0.18)], (0.5, 0.28, 0.17), "#81766a", 10, rot=(0, math.pi / 2, 0.4))
    k.tube([(-0.44, 0.34, 0.14), (-0.2, 0.42, 0.14)], 0.014, OCHRE, 5)
    return k


def codex():
    k = Kit(building=True)
    k.prism([(-0.5, 0), (0.5, 0), (0.42, 0.5), (-0.42, 0.5)], 0.6, (0, 0, 0), WOOD)
    with k.at(0, 0.06, 0.56, pitch=0.5):
        k.box((1.0, 0.66, 0.03), (0, 0, 0), LEATHER)
        for side in (-1, 1):
            k.sheet(lambda u, v, side=side: (side * u * 0.46, (v - 0.5) * 0.6, 0.03 + 0.09 * math.sin(math.pi * min(1, u * 1.1)) ** 0.7), 8, 1, PAPER, 0.03)
            for row in range(6):
                k.box((0.3, 0.014, 0.006), (side * 0.25, 0.2 - row * 0.07, 0.135), DARK)
        k.box((0.09, 0.09, 0.008), (-0.38, 0.2, 0.1), RED)
        k.box((0.09, 0.09, 0.008), (0.12, 0.2, 0.12), GOLD, metal=0.8)
    k.lathe([(0.08, 0), (0.03, 0.05), (0.03, 0.4), (0.06, 0.42)], (0.72, 0, 0), BRONZE, 10, 0.9)
    k.cone(0.035, 0.03, 0.22, (0.72, 0, 0.42), PAPER, 8)
    return k


def coins():
    k = Kit(building=True)
    table(k, 1.2, 0.8, 0.42)
    for i, (x, y, count) in enumerate(((-0.36, 0.1, 7), (-0.18, 0.18, 5), (-0.2, -0.06, 9), (-0.4, -0.14, 4), (0.0, 0.1, 6))):
        for j in range(count):
            k.cone(0.075, 0.075, 0.022, (x + 0.006 * math.sin(j * 3 + i), y, 0.45 + j * 0.026), GOLD if i % 2 else "#a39a88", 12, metal=0.9)
    k.sculpt([[((0.36, 0.0, 0.54), 0.13), ((0.36, 0.0, 0.7), 0.06)], [((0.36, 0, 0.72), 0.075), ((0.36, 0, 0.76), 0.08)]], LEATHER, 0.03, 220)
    for i in range(6):
        k.cone(0.07, 0.07, 0.02, (0.2 + 0.07 * (i % 3), 0.2 + 0.05 * (i // 3), 0.455 + i * 0.008), GOLD, 10, metal=0.9)
    k.tube([(0.1, -0.3, 0.45), (0.1, -0.3, 0.98)], 0.014, BRONZE, 6, 0.9)
    k.tube([(-0.14, -0.3, 0.94), (0.34, -0.3, 0.98)], 0.01, BRONZE, 5, 0.9)
    for x, z in ((-0.14, 0.72), (0.34, 0.76)):
        k.lathe([(0.02, 0), (0.1, 0.03), (0.09, 0.035)], (x, -0.3, z), BRONZE, 12, 0.9)
        k.tube([(x, -0.3, z + 0.2), (x + 0.08, -0.3, z + 0.02)], 0.004, DARK, 3)
        k.tube([(x, -0.3, z + 0.2), (x - 0.08, -0.3, z + 0.02)], 0.004, DARK, 3)
    return k


def harvest():
    k = Kit(building=True)
    for x, y, color, crop in ((-0.45, 0.1, OCHRE, "#b48c48"), (0.1, 0.25, "#875132", "#a3412a"), (0.55, 0.0, OCHRE, "#577867"), (0.05, -0.3, "#875132", "#8f4f2c")):
        k.lathe([(0.2, 0), (0.26, 0.26), (0.27, 0.28), (0.24, 0.24)], (x, y, 0), color, 12)
        for i in range(11):
            a, r = i * 2.4, 0.055 * math.sqrt(i)
            k.ball((0.07, 0.06, 0.055), (x + math.cos(a) * r, y + math.sin(a) * r, 0.29 - r * 0.2), crop, 1)
    for i in range(12):
        x = -0.85 + (i % 6) * 0.1
        k.tube([(x, -0.5 + (i // 6) * 0.14, 0), (x + 0.03, -0.5 + (i // 6) * 0.14, 0.62)], 0.012, GREEN, 4)
        k.ball((0.03, 0.03, 0.08), (x + 0.03, -0.5 + (i // 6) * 0.14, 0.66), OCHRE, 1)
    k.stamp(person(LINEN, "straw", weapon="basket", robe=True, stride=0.05), 0.75, -0.55, 0, yaw=0.5)
    return k


def harbour():
    k = Kit(building=True)
    k.box((2.2, 1.1, 0.02), (0, 0.75, 0.01), "#416080")
    k.box((2.2, 0.8, 0.14), (0, -0.2, 0.07), STONE)
    for x in (-0.55, 0.5):
        k.box((0.18, 0.7, 0.1), (x, 0.5, 0.09), WOOD)
        for y in (0.3, 0.6, 0.82):
            k.tube([(x - 0.09, y, 0), (x - 0.09, y, 0.2)], 0.018, WOOD, 5)
    for i in range(4):
        house(k, -0.8 + i * 0.5, -0.36, 0.36, 0.4, 0.3 + 0.08 * (i % 2), ["#cfc1a0", "#b57f58"][i % 2], flat=i % 2 == 0)
    k.prism([(-0.42, 0.03), (0.4, 0.03), (0.56, 0.24), (0.3, 0.17), (-0.34, 0.17), (-0.5, 0.26)], 0.26, (0, 0.72, 0), WOOD)
    k.tube([(0, 0.72, 0.1), (0, 0.72, 0.98)], 0.018, WOOD, 6)
    with k.move(CLOTH, (0, 0.72, 0.9), 0, 0.06):
        k.sheet(lambda u, v: ((u - 0.5) * 0.62, 0.72 + 0.08 * math.sin(math.pi * v), 0.92 - v * 0.52), 4, 4, LINEN, 0.012)
    for i in range(7):
        k.lathe([(0.05, 0), (0.065, 0.06), (0.05, 0.13)], (-0.3 + i * 0.1, 0.06 + 0.06 * (i % 2), 0.14), "#8f4f2c", 8)
    k.stamp(person(LINEN, "turban", weapon="bundle"), 0.72, 0.1, 0.14, scale=0.42)
    k.stamp(person(OCHRE, "bare", weapon="bundle"), -0.7, 0.06, 0.14, scale=0.42, phase=0.4)
    return k


def bazaar():
    k = Kit(building=True)
    k.box((1.9, 1.3, 0.03), (0, 0, 0.015), SAND)
    for i in range(5):
        x, y = -0.76 + (i % 3) * 0.76, -0.34 if i < 3 else 0.46
        color = [RED, OCHRE, BLUE, GREEN, "#875132"][i]
        for dx in (-0.26, 0.26):
            k.tube([(x + dx, y + 0.2, 0), (x + dx, y + 0.2, 0.6)], 0.014, WOOD, 4)
            k.tube([(x + dx, y - 0.2, 0), (x + dx, y - 0.2, 0.74)], 0.014, WOOD, 4)
        for j in range(4):
            k.sheet(lambda u, v, j=j, x=x, y=y: (x - 0.3 + (j + u) * 0.15, y - 0.24 + v * 0.5, 0.76 - v * 0.16 + 0.02 * math.sin(math.pi * v)), 1, 2, color if j % 2 else LINEN, 0.014)
        k.box((0.5, 0.26, 0.2), (x, y + 0.06, 0.1), WOOD)
        for j in range(6):
            k.ball((0.05, 0.05, 0.04), (x - 0.2 + j * 0.08, y + 0.08, 0.22), [OCHRE, RED, GREEN][(i + j) % 3], 1)
        k.stamp(person([LINEN, OCHRE, BLUE][i % 3], "turban", robe=True, stride=0), x + 0.05, y - 0.16, 0, scale=0.55)
    for i, (x, y) in enumerate(((-0.35, 0.1), (0.4, 0.05), (0.05, 0.72), (0.8, 0.5))):
        k.stamp(person(["#74503c", LINEN, RED, BLUE][i], "hood" if i % 2 else "bare", weapon="basket" if i % 2 else "bundle"), x, y, 0, yaw=i * 1.7, scale=0.56, phase=i * 0.3)
    return k


def loom():
    k = Kit(building=True)
    for x in (-0.55, 0.55):
        k.box((0.08, 0.08, 1.1), (x, -0.3, 0.55), WOOD)
        k.box((0.08, 0.9, 0.08), (x, 0.1, 0.34), WOOD)
        k.box((0.08, 0.08, 0.5), (x, 0.5, 0.25), WOOD)
    for z in (0.7, 1.08):
        k.box((1.2, 0.07, 0.07), (0, -0.3, z), WOOD)
    k.lathe([(0.07, 0), (0.07, 1.1)], (-0.55, 0.5, 0.42), LINEN, 10, rot=(0, math.pi / 2, 0))
    k.sheet(lambda u, v: ((u - 0.5) * 0.9, -0.28 + v * 0.78, 0.72 - v * 0.24), 1, 3, RED, 0.012)
    for i in range(9):
        k.box((0.02, 0.5, 0.004), (-0.4 + i * 0.1, 0.2, 0.585), GOLD, rot=(-0.3, 0, 0))
    with k.move(WHEEL, (0.95, -0.1, 0.34), 0, 0.1):
        k.lathe([(0.3, 0), (0.3, 0.04), (0.26, 0.04), (0.26, 0)], (0.93, -0.1, 0.34), WOOD, 16, rot=(0, math.pi / 2, 0))
        for i in range(4):
            k.box((0.03, 0.02, 0.56), (0.95, -0.1, 0.34), WOOD, rot=(i * math.pi / 4, 0, 0))
    k.stamp(person(BLUE, "bare", robe=True, stride=0, strike=0.3), 0, 0.82, 0, yaw=math.pi, scale=0.95)
    return k


MODELS = {"chart": chart, "tablet": tablet, "codex": codex, "coins": coins, "harvest": harvest, "harbour": harbour, "bazaar": bazaar, "loom": loom}
