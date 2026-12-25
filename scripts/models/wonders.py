import math

from beings import BLUE, BRONZE, DARK, GOLD, IRON, LEATHER, LINEN, OCHRE, RED, WOOD, person
from kit import BOB, CLOTH, FLAME, PROPELLER, SMOKE, SWING, Kit
from places import MARBLE, SLATE, STONE, house

PAPER = "#d8c79c"


def blaze(k, x, y, z, size, seed=0.0):
    for i, (dx, dy, tall) in enumerate(((0, 0, 1.0), (0.5, 0.2, 0.7), (-0.45, 0.25, 0.75), (0.1, -0.5, 0.65))):
        with k.move(FLAME, (x + dx * size, y + dy * size, z), i * 0.27 + seed, 0.6):
            k.lathe([(0.02, 0), (0.42 * size, 0.28 * size * tall), (0.3 * size, 0.8 * size * tall), (0.01, 1.7 * size * tall)], (x + dx * size, y + dy * size, z), ["#d9822b", "#c1531d", "#e8b04a", "#b8431a"][i], 7, crease=70)


def plume(k, x, y, z, size, count=5, color="#5f574c", seed=0.0):
    for i in range(count):
        with k.move(SMOKE, (x, y, z), i / count + seed, 1.0):
            k.ball(size, (x, y, z), color, 1)


def battle():
    k = Kit()
    ours = person(RED, "conical", IRON, "kite", "spear", shield_color=RED, stride=0.5)
    ours_sword = person("#5c4a34", "conical", IRON, "kite", "sword", shield_color=OCHRE, stride=0.5)
    theirs = person(BLUE, "conical", BRONZE, "round", "sword", shield_color=BLUE, stride=0.5)
    theirs_spear = person(LINEN, "conical", BRONZE, "round", "spear", shield_color=BRONZE, stride=0.5)
    for i, x in enumerate((-0.66, -0.22, 0.24, 0.68)):
        k.stamp(ours if i % 2 else ours_sword, x, -0.36 - 0.08 * (i % 2), 0, yaw=0.12 * (i - 1.5), phase=i * 0.23)
        k.stamp(theirs if i % 2 else theirs_spear, x + 0.08, 0.36 + 0.09 * (i % 2), 0, yaw=math.pi + 0.1 * (i - 1.5), phase=i * 0.31 + 0.12)
    for x, y, color in ((-0.45, -0.95, RED), (0.42, 0.95, BLUE)):
        k.tube([(x, y, 0), (x, y, 1.75)], 0.022, WOOD, 6)
        with k.move(CLOTH, (x, y, 1.6), 0, 0.3):
            k.sheet(lambda u, v, x=x, y=y: (x + 0.02 + u * 0.62, y, 1.72 - v * 0.4 - u * 0.05), 8, 3, color, 0.014)
    return k


def burning():
    k = Kit()
    for i, (x, y) in enumerate(((0, 0), (-0.55, 0.3), (0.55, 0.25), (-0.35, -0.5), (0.4, -0.45), (0.05, 0.65))):
        house(k, x, y, 0.36, 0.48, 0.3 + 0.08 * (i % 2), "#5d4a38", "#3a2a20", i * 1.1, flat=i % 2 == 0)
    for i, (x, y, size) in enumerate(((0, 0, 0.3), (-0.55, 0.3, 0.2), (0.45, -0.4, 0.23))):
        blaze(k, x, y, 0.3, size, i * 0.31)
        plume(k, x, y, 0.75, 0.17, 4, seed=i * 0.13)
    return k


def armillary():
    k = Kit()
    k.lathe([(0.42, 0), (0.42, 0.05), (0.12, 0.12), (0.06, 0.35), (0.11, 0.42), (0.04, 0.55)], (0, 0, 0), WOOD, 16)

    def ring(radius, tilt, yaw, width, spin):
        with k.at(0, 0, 1.08, yaw=yaw, pitch=tilt):
            with k.move(PROPELLER if spin else 0, (0, 0, 0), 0, 0.02):
                k.lathe([(radius, -width), (radius, width), (radius * 0.94, width), (radius * 0.94, -width), (radius, -width)], (0, 0, 0), BRONZE, 36, 0.95)

    ring(0.56, math.pi / 2, 0, 0.022, False)
    ring(0.54, 0, 0, 0.03, False)
    ring(0.5, 0.41, 0.6, 0.045, False)
    ring(0.47, math.pi / 2, 1.3, 0.018, False)
    k.ball(0.15, (0, 0, 1.08), "#3f5f68", 2, metal=0.4)
    k.tube([(0, -0.24, 0.55), (0, 0.24, 1.62)], 0.011, GOLD, 5, 0.9)
    return k


def scroll():
    k = Kit()
    k.box((1.15, 0.78, 0.06), (0, 0, 0.62), WOOD)
    for x in (-0.48, 0.48):
        for y in (-0.3, 0.3):
            k.lathe([(0.035, 0), (0.055, 0.12), (0.03, 0.3), (0.05, 0.6)], (x, y, 0), WOOD, 8)
    k.sheet(lambda u, v: ((u - 0.5) * 0.62, (v - 0.5) * 0.5, 0.662 + 0.012 * math.sin(u * 9)), 10, 1, PAPER, 0.004)
    for x in (-0.33, 0.33):
        k.tube([(x, -0.27, 0.69), (x, 0.27, 0.69)], 0.042, PAPER, 9)
    for i in range(6):
        k.box((0.36, 0.012, 0.004), (0.0, -0.17 + i * 0.055, 0.678), DARK)
    k.lathe([(0.05, 0), (0.045, 0.02)], (0.17, -0.2, 0.672), RED, 10)
    k.lathe([(0.055, 0), (0.06, 0.06), (0.025, 0.09)], (0.45, 0.16, 0.65), BRONZE, 10, 0.9)
    with k.move(CLOTH, (0.45, 0.16, 0.74), 0, 0.04):
        k.prism([(0, 0), (0.05, 0.1), (0.07, 0.38), (0.0, 0.46), (-0.03, 0.2)], 0.008, (0.45, 0.16, 0.72), LINEN, (0, 0.3, 0))
    return k


def crown():
    k = Kit()
    k.box((0.8, 0.8, 0.5), (0, 0, 0.25), STONE, 0.94)
    k.box((0.88, 0.88, 0.07), (0, 0, 0.53), STONE)
    k.ball((0.42, 0.42, 0.13), (0, 0, 0.66), RED, 2)
    k.lathe([(0.27, 0), (0.29, 0.05), (0.27, 0.1), (0.3, 0.2), (0.28, 0.2), (0.25, 0.0)], (0, 0, 0.75), GOLD, 24, 0.98)
    for i in range(8):
        a = i * math.tau / 8
        x, y = math.cos(a) * 0.3, math.sin(a) * 0.3
        k.cone(0.05, 0.004, 0.2, (x, y, 0.94), GOLD, 4, metal=0.98)
        k.ball(0.026, (x, y, 1.15), [RED, BLUE][i % 2], 1, metal=0.6)
    return k


def tomb():
    k = Kit()
    k.box((0.95, 0.95, 0.12), (0, 0, 0.06), STONE)
    k.box((0.72, 0.72, 0.26), (0, 0, 0.25), MARBLE)
    k.lathe([(0.27, 0), (0.22, 0.06), (0.19, 0.85), (0.185, 0.9)], (0, 0, 0.38), MARBLE, 16)
    k.lathe([(0.185, 0), (0.12, 0.09), (0.02, 0.05)], (0.02, 0, 1.28), MARBLE, 9)
    k.lathe([(0.19, 0), (0.18, 0.42), (0.27, 0.5), (0.27, 0.56)], (0.62, 0.35, 0.19), MARBLE, 14, rot=(math.pi / 2, 0, 0.9))
    k.sculpt([[((0.28, 0.28, 0.5), 0.05), ((0.05, 0.4, 0.42), 0.05), ((-0.25, 0.32, 0.5), 0.045)]], "#4d5a3c", 0.026, 160)
    return k


def library():
    k = Kit()
    for i, (size, color, yaw) in enumerate((((0.95, 0.7, 0.16), LEATHER, 0.0), ((0.85, 0.62, 0.13), RED, 0.25), ((0.75, 0.56, 0.12), BLUE, -0.15))):
        z = 0.08 + i * 0.15
        with k.at(0, 0, z, yaw=yaw):
            k.box((size[0], size[1], size[2]), (0, 0, 0), color)
            k.box((size[0] * 0.97, size[1] * 0.96, size[2] * 0.72), (0.03, 0.02, 0), PAPER)
    for side in (-1, 1):
        k.sheet(lambda u, v, side=side: (side * u * 0.44, (v - 0.5) * 0.56, 0.5 + 0.1 * math.sin(math.pi * u ** 0.7) + u * 0.05), 8, 1, PAPER, 0.03)
    k.lathe([(0.07, 0), (0.07, 0.03), (0.03, 0.06), (0.03, 0.3)], (0.62, 0.1, 0), BRONZE, 10, 0.9)
    k.cone(0.026, 0.026, 0.2, (0.62, 0.1, 0.3), LINEN, 8)
    with k.move(FLAME, (0.62, 0.1, 0.5), 0, 0.5):
        k.lathe([(0.005, 0), (0.028, 0.04), (0.002, 0.13)], (0.62, 0.1, 0.5), "#e8b04a", 6)
    return k


def press():
    k = Kit()
    for x in (-0.42, 0.42):
        k.box((0.14, 0.2, 1.5), (x, 0, 0.75), WOOD)
        k.box((0.24, 0.6, 0.12), (x, 0, 0.06), WOOD)
    for z in (0.5, 1.2, 1.48):
        k.box((1.0, 0.24, 0.13), (0, 0, z), WOOD)
    k.lathe([(0.055, 0), (0.055, 0.42)], (0, 0, 0.82), BRONZE, 10, 0.8)
    k.box((0.5, 0.42, 0.07), (0, 0, 0.8), LEATHER)
    k.tube([(0, 0, 0.98), (0.55, 0.3, 0.98)], 0.02, WOOD, 6)
    k.box((0.56, 1.2, 0.05), (0, 0.32, 0.62), WOOD)
    k.box((0.42, 0.5, 0.02), (0, 0.6, 0.66), PAPER)
    k.stamp(person("#5d4a36", stride=0, trousers=DARK), 0.85, 0.2, 0, yaw=1.6, scale=1.05)
    return k


def market():
    k = Kit()
    for x, color in ((-0.55, RED), (0.55, OCHRE)):
        for px in (-0.38, 0.38):
            for py, tall in ((-0.3, 0.95), (0.3, 0.78)):
                k.tube([(x + px, py, 0), (x + px, py, tall)], 0.016, WOOD, 5)
        for i in range(6):
            k.sheet(lambda u, v, i=i, x=x: (x - 0.42 + (i + u) * 0.14, (v - 0.5) * 0.78, 0.97 - v * 0.2 + 0.02 * math.sin(math.pi * v)), 1, 3, color if i % 2 else LINEN, 0.014)
        k.box((0.7, 0.36, 0.3), (x, 0.05, 0.15), WOOD)
        for i in range(5):
            k.ball((0.07, 0.07, 0.055), (x - 0.26 + i * 0.13, 0.08, 0.33), [OCHRE, RED, "#6b6b3a"][i % 3], 1)
    for x, y, size in ((0, 0.62, 1), (0.22, 0.55, 0.8), (-0.95, 0.5, 0.9)):
        k.lathe([(0.02, 0), (0.05, 0.08), (0.1 * size, 0.24 * size), (0.085 * size, 0.33 * size), (0.035, 0.4 * size), (0.05, 0.46 * size)], (x, y, 0), "#9a5a35", 11)
    k.stamp(person(LINEN, "turban", robe=True, stride=0), 0.0, 0.1)
    return k


def rocket():
    k = Kit()
    k.box((0.95, 0.95, 0.12), (0, 0, 0.06), SLATE)
    k.lathe([(0.17, 0), (0.17, 0.95), (0.13, 1.05), (0.13, 1.55), (0.09, 1.62), (0.085, 1.85), (0.01, 2.15)], (0, 0, 0.22), LINEN, 18, 0.2)
    for z in (0.5, 1.12, 1.7):
        k.lathe([(0.174 if z < 1.1 else 0.134, 0), (0.174 if z < 1.1 else 0.134, 0.07)], (0, 0, z), DARK, 18)
    for i in range(4):
        with k.at(0, 0, 0, yaw=i * math.pi / 2):
            k.prism([(0.15, 0.2), (0.34, 0.16), (0.32, 0.36), (0.16, 0.56)], 0.02, (0, 0, 0), DARK)
    for x, y in ((0.42, -0.08), (0.42, 0.14), (0.6, -0.08), (0.6, 0.14)):
        k.tube([(x, y, 0.12), (x, y, 1.9)], 0.015, RED, 4)
    for i in range(9):
        k.box((0.2, 0.24, 0.018), (0.51, 0.03, 0.2 + i * 0.2), RED)
    k.box((0.36, 0.05, 0.04), (0.32, 0.03, 1.4), RED)
    plume(k, 0.05, 0, 0.12, 0.15, 5, "#b0a690")
    return k


def telegraph():
    k = Kit()
    for y in (-0.95, 0, 0.95):
        k.tube([(0, y, 0), (0, y, 1.35)], [0.035, 0.024], WOOD, 6)
        for z in (1.1, 1.25):
            k.box((0.5, 0.035, 0.035), (0, y, z), WOOD)
            for x in (-0.2, 0.2):
                k.ball(0.028, (x, y, z + 0.04), LINEN, 1)
    for x in (-0.2, 0.2):
        for z in (1.17, 1.32):
            k.tube([(x, -0.95 + i * 0.19, z - 0.1 * math.sin(math.pi * ((i * 0.2) % 1))) for i in range(11)], 0.007, DARK, 4)
    return k


def moai():
    k = Kit()
    k.box((2.0, 0.55, 0.16), (0, 0, 0.08), "#5d564c", 0.95)
    for x, size in ((-0.6, 0.92), (0, 1.08), (0.6, 0.97)):
        with k.at(x, 0, 0.16, scale=size):
            k.sculpt([[((-0.1, 0, 0.1), 0.16), ((-0.09, 0, 0.42), 0.14)], [((0.1, 0, 0.1), 0.16), ((0.09, 0, 0.42), 0.14)], [((0, 0.03, 0.6), 0.13), ((0, 0.0, 1.0), 0.135)], [((0, 0.16, 0.76), 0.05), ((0, 0.12, 0.93), 0.035)], [((-0.09, 0.09, 0.97), 0.035), ((0.09, 0.09, 0.97), 0.035)], [((0, 0.12, 0.6), 0.06), ((0, 0.12, 0.62), 0.06)]], "#766c5d", 0.034, 460)
    return k


def stele():
    k = Kit()
    k.box((0.75, 0.55, 0.14), (0, 0, 0.07), STONE)
    k.prism([(-0.25, 0), (0.25, 0), (0.22, 1.25), (0.14, 1.42), (0, 1.48), (-0.14, 1.42), (-0.22, 1.25)], 0.24, (0, 0, 0.14), "#36312b", metal=0.3)
    for i in range(11):
        k.box((0.38, 0.01, 0.018), (0, 0.122, 0.32 + i * 0.07), "#93835f")
    k.stamp(person("#93835f", "bare", stride=0, robe=True, skin="#93835f"), -0.08, 0.115, 1.14, scale=0.32)
    return k


def lighthouse():
    k = Kit()
    k.box((1.0, 1.0, 0.24), (0, 0, 0.12), STONE, 0.93)
    k.box((0.56, 0.56, 0.92), (0, 0, 0.7), MARBLE, 0.82)
    k.lathe([(0.24, 0), (0.2, 0.42), (0.23, 0.44)], (0, 0, 1.16), MARBLE, 8)
    k.lathe([(0.14, 0), (0.13, 0.26), (0.17, 0.28), (0.17, 0.31)], (0, 0, 1.6), MARBLE, 12)
    blaze(k, 0, 0, 1.92, 0.13)
    return k


def whale():
    k = Kit()
    k.sculpt([[((0, 0.75, 0.05), 0.2), ((0, 0.35, 0.18), 0.3), ((0, -0.2, 0.12), 0.25), ((0, -0.7, -0.05), 0.12)]], "#4a5150", 0.045, 520, 0.2)
    with k.move(SWING, (0, -0.7, 0), 0, 0.3):
        k.sculpt([[((0, -0.7, -0.02), 0.11), ((0, -1.1, 0.22), 0.06)], [((0, -1.1, 0.22), 0.05), ((-0.32, -1.3, 0.36), 0.025)], [((0, -1.1, 0.22), 0.05), ((0.32, -1.3, 0.36), 0.025)]], "#4a5150", 0.03, 240, 0.2)
    for i in range(4):
        with k.move(SMOKE, (0, 0.55, 0.45), i / 4, 0.8):
            k.ball(0.07, (0, 0.55, 0.45), "#d7cfb6", 1)
    return k


def serpent():
    k = Kit()
    for index, (y, radius) in enumerate(((0.35, 0.34), (-0.4, 0.27), (-0.98, 0.18))):
        with k.move(BOB, (0, y, 0), index * 0.2, 0.25):
            k.tube([(0, y + math.cos(a) * radius, math.sin(a) * radius * 1.15 - 0.08) for a in [math.pi * i / 10 for i in range(11)]], [0.09 - index * 0.022] * 11, "#46574a", 9, 0.25)
            for i in range(1, 10, 2):
                a = math.pi * i / 10
                k.cone(0.035, 0.002, 0.11, (0, y + math.cos(a) * radius, math.sin(a) * radius * 1.15), "#8c6432", 4)
    with k.move(BOB, (0, 1, 0), 0.8, 0.2):
        k.tube([(0, 0.95, -0.1), (0, 0.98, 0.35), (0, 0.9, 0.68), (0, 1.08, 0.86), (0, 1.38, 0.8)], [0.1, 0.09, 0.085, 0.1, 0.035], "#46574a", 9, 0.25)
        k.tube([(0, 0.92, 0.9), (0, 0.76, 1.08)], [0.03, 0.004], "#8c6432", 5)
    return k


MODELS = {
    "whale": whale,
    "serpent": serpent,
    "battle": battle,
    "burning": burning,
    "armillary": armillary,
    "scroll": scroll,
    "crown": crown,
    "tomb": tomb,
    "library": library,
    "press": press,
    "market": market,
    "rocket": rocket,
    "telegraph": telegraph,
    "moai": moai,
    "stele": stele,
    "lighthouse": lighthouse,
}
