import math

from beings import BRONZE, DARK, GOLD, IRON, LINEN, OCHRE, RED, WOOD, person
from flames import blaze
from kit import BOB, CLOTH, OAR, SINKS, SMOKE, VICTOR, WHEEL, Kit
from ships import HULL, PALE, TAR, frigate, hull, junk, lateen, mast, oars, square, steamer

HALF = math.pi / 2


def smoke(k, x, y, z, size, count=4, color="#b9ad94", seed=0.0):
    for i in range(count):
        with k.move(SMOKE, (x, y, z), i / count + seed, 0.8):
            k.ball(size, (x, y, z), color, 1)


def splash(k, x, y, tall, seed):
    with k.move(BOB, (x, y, 0), seed, 0.5):
        k.lathe([(0.12, 0), (0.05, tall * 0.4), (0.09, tall * 0.8), (0.02, tall)], (x, y, 0), LINEN, 7, crease=80)


def trireme(sail=None, stripe=RED, count=9):
    k = Kit()
    hull(k, 3.0, 0.5, 0.3, HULL, bow=0.35, stern=1.2, band=stripe)
    k.cone(0.08, 0.01, 0.42, (0, 1.5, -0.04), BRONZE, 6, (-HALF, 0, 0), 0.9)
    k.tube([(0, -1.42, 0.62), (0, -1.58, 0.85), (0, -1.4, 1.02)], [0.05, 0.045, 0.02], OCHRE, 5)
    oars(k, count, 1.9, 0.3, 0.26)
    for i in range(4):
        k.stamp(person(LINEN, "greek", BRONZE, "round", "spear", stride=0, shield_color=stripe), 0.0, 0.85 - i * 0.42, 0.24, scale=0.46)
    if sail:
        mast(k, 0.0, 0.2, 1.3)
        square(k, 0.02, 0.55, 1.0, 0.66, sail, 0.2)
    return k


def ramming():
    k = Kit()
    with k.act(SINKS, 0.1):
        k.stamp(trireme(LINEN, OCHRE), 0.0, 0.75, 0, yaw=HALF + 0.15, scale=0.8)
    with k.act(VICTOR, 0.1):
        k.stamp(trireme(None, RED), 0.1, -0.85, 0, yaw=0.0, scale=0.8, phase=0.3)
        k.stamp(trireme(RED, RED, 7), -1.15, -0.95, 0, yaw=-0.3, scale=0.62, phase=0.6)
    return k


def broadside():
    k = Kit()
    with k.act(VICTOR, 0.2):
        k.stamp(frigate(), -0.72, -0.1, 0, yaw=0.08, scale=0.86)
        for i in range(4):
            smoke(k, -0.2, 0.7 - i * 0.45, 0.42, 0.13, 3, seed=i * 0.21)
            blaze(k, -0.3, 0.62 - i * 0.45, 0.36, 0.07, i * 0.3)
    with k.act(SINKS, 0.35):
        k.stamp(frigate(), 0.82, 0.1, 0, yaw=math.pi - 0.1, scale=0.8, phase=0.5)
        blaze(k, 0.82, 0.3, 0.55, 0.2, 0.2)
        smoke(k, 0.82, 0.3, 0.9, 0.2, 4, "#5f574c")
    return k


def ironclads():
    k = Kit()
    with k.act(VICTOR, 0.2):
        k.stamp(steamer(True), -0.7, -0.35, 0, yaw=0.1, scale=0.8)
    with k.act(SINKS, 0.4):
        k.stamp(steamer(True), 0.78, 0.35, 0, yaw=0.28, scale=0.72, phase=0.4)
        blaze(k, 0.78, 0.25, 0.5, 0.2, 0.1)
        smoke(k, 0.78, 0.25, 0.9, 0.22, 4, "#4a4037")
    for x, y, tall, seed in ((0.1, 0.95, 0.7, 0.0), (1.3, -0.6, 0.55, 0.35), (0.25, -0.2, 0.45, 0.7)):
        splash(k, x, y, tall, seed)
    return k


def carapace(k):
    hull(k, 2.6, 0.92, 0.46, "#5b3622", bow=0.3, stern=0.3, sheer=0.2, band=OCHRE)
    k.sheet(lambda u, v: ((u - 0.5) * 0.98 * math.sin(math.pi * (0.1 + 0.8 * v)) ** 0.5, (v - 0.5) * 2.35, 0.48 + 0.34 * math.sin(math.pi * u) * math.sin(math.pi * (0.08 + 0.84 * v)) ** 0.5), 10, 12, "#3f5142", 0.02)
    for row in range(8):
        for side in (-2, -1, 1, 2):
            y = -0.88 + row * 0.25
            u = 0.5 + side * 0.16
            k.cone(0.022, 0.002, 0.1, ((u - 0.5) * 0.98, y, 0.47 + 0.34 * math.sin(math.pi * u)), IRON, 4, metal=0.7)
    for i in range(6):
        for side in (-1, 1):
            k.tube([(side * 0.38, -0.7 + i * 0.28, 0.44), (side * 0.56, -0.7 + i * 0.28, 0.44)], 0.022, DARK, 5, 0.6)


def turtle():
    k = Kit()
    carapace(k)
    k.tube([(0, 1.15, 0.5), (0, 1.35, 0.78), (0, 1.52, 0.98)], [0.09, 0.08, 0.07], OCHRE, 7)
    k.ball((0.1, 0.16, 0.1), (0, 1.62, 1.02), OCHRE, 1)
    for side in (-1, 1):
        k.cone(0.025, 0.004, 0.16, (side * 0.06, 1.55, 1.08), LINEN, 5, (0.6, 0, 0))
    oars(k, 8, 1.7, 0.45, 0.28)
    for y, tall in ((0.45, 1.75), (-0.5, 1.6)):
        mast(k, y, 0.7, tall)
        with k.move(CLOTH, (0, y, tall), 0.2, 0.07):
            k.sheet(lambda u, v, y=y, tall=tall: ((u - 0.4) * 0.85, y + 0.05 + 0.07 * math.sin(math.pi * u), 0.95 + v * (tall - 1.0)), 5, 5, "#b48c48", 0.014)
    return k


def turtleship():
    k = Kit()
    with k.act(VICTOR, 0.1):
        k.stamp(turtle(), -0.5, -0.4, 0, yaw=-0.25)
        smoke(k, -0.12, 1.2, 0.95, 0.12, 4)
    with k.act(SINKS, 0.3):
        k.stamp(junk(), 0.95, 0.85, 0, yaw=1.2, scale=0.66, phase=0.4)
        blaze(k, 0.95, 0.85, 0.45, 0.16)
    return k


def cog():
    k = Kit()
    hull(k, 2.4, 0.95, 0.58, HULL, bow=0.55, stern=0.55, sheer=0.3, band=PALE)
    k.box((0.62, 0.5, 0.3), (0, -0.92, 0.95), HULL, 1.12)
    k.box((0.44, 0.36, 0.22), (0, 0.98, 0.92), HULL, 1.12)
    mast(k, 0.05, 0.4, 2.05)
    with k.move(CLOTH, (0, 0.08, 1.85), 0.1, 0.1):
        for i in range(4):
            k.sheet(lambda u, v, i=i: (-0.72 + (i + u) * 0.36, 0.1 + 0.26 * math.sin(math.pi * (0.1 + v * 0.8)), 0.85 + v * 1.0), 3, 6, LINEN if i % 2 else RED, 0.014)
    k.tube([(-0.78, 0.08, 1.86), (0.78, 0.08, 1.86)], 0.018, WOOD, 5)
    k.lathe([(0.09, 0), (0.12, 0.14), (0.11, 0.14), (0.05, 0.02)], (0, 0.05, 1.98), WOOD, 8)
    return k


def barque():
    k = Kit()
    hull(k, 2.8, 0.56, 0.24, "#b08a52", bow=1.6, stern=1.7, sheer=0.42, trim=RED)
    k.tube([(0, 1.38, 0.62), (0, 1.5, 0.95), (0, 1.42, 1.12)], [0.05, 0.05, 0.07], OCHRE, 6)
    k.tube([(0, -1.38, 0.62), (0, -1.52, 0.98), (0, -1.36, 1.2)], [0.05, 0.05, 0.07], OCHRE, 6)
    k.box((0.36, 0.55, 0.32), (0, -0.55, 0.46), LINEN, 0.94)
    k.box((0.42, 0.62, 0.04), (0, -0.55, 0.64), RED)
    mast(k, 0.25, 0.2, 1.7)
    square(k, 0.27, 0.55, 0.95, 1.05, LINEN, 0.2, taper=0.8)
    for side in (-1, 1):
        k.tube([(side * 0.2, -1.05, 0.62), (side * 0.36, -1.35, 0.02)], 0.018, WOOD, 5)
    oars(k, 5, 1.0, 0.3, 0.24)
    for y in (0.75, -0.05):
        k.stamp(person(LINEN, skin="#7a4f34", weapon="staff", stride=0), 0, y, 0.16, scale=0.48)
    return k


def roundship():
    k = Kit()
    hull(k, 2.3, 0.95, 0.5, HULL, bow=0.85, stern=0.95, sheer=0.34, band=OCHRE)
    k.tube([(0, 1.08, 0.72), (0, 1.26, 1.0), (0, 1.38, 1.02), (0, 1.42, 0.92)], [0.05, 0.045, 0.05, 0.02], OCHRE, 6)
    k.tube([(0, -1.05, 0.75), (0, -1.28, 1.1), (0, -1.05, 1.25), (0, -0.95, 1.12)], [0.05, 0.045, 0.035, 0.015], OCHRE, 6)
    mast(k, 0.1, 0.35, 1.75)
    square(k, 0.13, 0.75, 1.3, 0.86, LINEN, 0.24)
    for i in range(4):
        k.lathe([(0.03, 0), (0.08, 0.1), (0.07, 0.2), (0.03, 0.28)], ((i % 2 - 0.5) * 0.3, -0.35 - (i // 2) * 0.22, 0.4), "#a3412a", 7)
    for side in (-1, 1):
        k.tube([(side * 0.36, -0.95, 0.75), (side * 0.52, -1.2, 0.05)], 0.02, WOOD, 5)
    return k


def paddler():
    k = Kit()
    hull(k, 3.1, 0.62, 0.42, TAR, bow=0.4, stern=0.35, sheer=0.25, band=OCHRE)
    k.box((0.44, 1.3, 0.16), (0, -0.1, 0.54), LINEN)
    for side in (-1, 1):
        with k.move(WHEEL, (side * 0.44, 0.05, 0.32), 0, 0.4):
            for i in range(8):
                a = i * math.tau / 8
                k.box((0.16, 0.05, 0.1), (side * 0.44, 0.05 + math.cos(a) * 0.3, 0.32 + math.sin(a) * 0.3), RED, 1, (a, 0, 0))
        k.lathe([(0.36, 0), (0.36, 0.02)], (side * 0.35, 0.05, 0.32), WOOD, 14, rot=(0, side * HALF, 0))
    k.lathe([(0.09, 0), (0.085, 0.9), (0.12, 0.94)], (0, 0.1, 0.6), DARK, 10, 0.2)
    smoke(k, 0, 0.1, 1.55, 0.14, 4, "#81766a")
    for y in (1.05, -1.05):
        mast(k, y, 0.4, 1.9)
        square(k, y + 0.03, 1.05, 0.8, 0.55, LINEN, 0.14)
    return k


def carrier():
    k = Kit()
    hull(k, 3.8, 0.74, 0.44, "#5d605c", bow=0.3, stern=0.1, sheer=0.2, trim="#4a4037")
    k.box((1.02, 3.55, 0.05), (0, 0, 0.56), "#4a4037", 1)
    for i in range(7):
        k.box((0.03, 0.24, 0.01), (0, -1.45 + i * 0.48, 0.59), LINEN)
    k.box((0.2, 0.62, 0.34), (0.42, 0.1, 0.75), "#81766a", 0.85)
    k.tube([(0.42, 0.1, 0.9), (0.42, 0.1, 1.35)], 0.02, DARK, 5)
    for i in range(6):
        x, y = (-0.28 if i % 2 else 0.16), -1.4 + i * 0.3
        k.tube([(x, y - 0.12, 0.65), (x, y + 0.13, 0.65)], [0.02, 0.03], IRON, 6)
        k.box((0.32, 0.07, 0.015), (x, y + 0.03, 0.655), IRON)
        k.box((0.12, 0.04, 0.012), (x, y - 0.11, 0.66), IRON)
    return k


def container():
    k = Kit()
    hull(k, 3.8, 0.78, 0.42, "#23344a", bow=0.25, stern=0.15, sheer=0.2, trim=RED, band=RED)
    colors = [RED, "#416080", OCHRE, "#577867", "#875132", "#81766a"]
    for row in range(8):
        for column in range(3):
            for layer in range(2 + (row * 5 + column * 3) % 2):
                k.box((0.2, 0.31, 0.13), ((column - 1) * 0.215, 1.3 - row * 0.335, 0.5 + layer * 0.14), colors[(row * 3 + column + layer * 2) % 6])
    k.box((0.64, 0.24, 0.62), (0, -1.5, 0.72), LINEN, 0.95)
    k.box((0.74, 0.12, 0.08), (0, -1.46, 1.02), DARK)
    k.lathe([(0.08, 0), (0.08, 0.3)], (0, -1.68, 0.9), RED, 8)
    return k


MODELS = {
    "ramming": ramming,
    "broadside": broadside,
    "ironclads": ironclads,
    "turtleship": turtleship,
    "cog": cog,
    "barque": barque,
    "roundship": roundship,
    "paddler": paddler,
    "carrier": carrier,
    "container": container,
}
