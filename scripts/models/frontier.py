import math

from beings import DARK, LEATHER, LINEN, OCHRE, RED, WOOD, limb, ox, person
from kit import CLOTH, SMOKE, SWING, Kit
from masonry import tree
from places import MARBLE, PLASTER, SLATE, STONE, TILE, gable
from ships import TAR, hull, mast, square

VERDIGRIS, FUR = "#577867", "#4a3120"


def tipis():
    k = Kit()
    spots = ((-0.62, -0.25, 1.0, RED), (0.1, -0.55, 1.1, OCHRE), (0.72, 0.0, 0.92, TILE), (-0.25, 0.5, 0.85, OCHRE))
    for x, y, size, tone in spots:
        with k.at(x, y, 0, yaw=x, scale=size):
            k.lathe([(0.32, 0), (0.17, 0.42), (0.05, 0.76)], (0, 0, 0), LINEN, 12, crease=50)
            k.lathe([(0.324, 0), (0.28, 0.12), (0.276, 0.12)], (0, 0, 0), tone, 12, crease=50)
            for i in range(5):
                a = i * math.tau / 5
                k.tube([(math.cos(a) * 0.06, math.sin(a) * 0.06, 0.7), (-math.cos(a) * 0.09, -math.sin(a) * 0.09, 0.95)], 0.009, WOOD, 4)
            k.prism([(-0.08, 0), (0.08, 0), (0, 0.32)], 0.05, (0, 0.27, 0), DARK, (0.42, 0, 0))
    for i in range(3):
        with k.move(SMOKE, (0.1, -0.55, 1.05), i / 3, 0.5):
            k.ball(0.05, (0.1, -0.55, 1.05), "#a89a7c", 1)
    k.stamp(person(LEATHER, "bare", stride=0, cloak=RED), 0.3, 0.45, 0, yaw=0.5, scale=0.42)
    k.stamp(person("#8a6a43", "bare", stride=0, robe=True), 0.48, 0.55, 0, yaw=-0.6, scale=0.4)
    for z in (0.16, 0.3):
        k.tube([(-0.85, 0.35, z), (-0.6, 0.75, z)], 0.01, WOOD, 4)
    for x, y in ((-0.85, 0.35), (-0.6, 0.75)):
        k.tube([(x, y, 0), (x, y, 0.36)], 0.014, WOOD, 4)
    k.box((0.3, 0.012, 0.13), (-0.725, 0.55, 0.23), LEATHER, rot=(0, 0, 1.01))
    return k


def bison():
    k = Kit()

    def beast(x, y, phase, size, yaw=0.0):
        one = Kit()
        one.sculpt([[((0, 0.28, 0.62), 0.24), ((0, 0.02, 0.58), 0.2), ((0, -0.36, 0.5), 0.16)], [((0, 0.34, 0.74), 0.17), ((0, 0.14, 0.78), 0.13)], [((0, 0.5, 0.5), 0.15), ((0, 0.68, 0.38), 0.1)]], FUR, 0.045, 420)
        one.sculpt([[((0, 0.48, 0.42), 0.15), ((0, 0.6, 0.26), 0.06)], [((0, 0.36, 0.44), 0.17), ((0, 0.3, 0.32), 0.1)]], TAR, 0.045, 160)
        for side in (-1, 1):
            one.tube([(side * 0.1, 0.6, 0.5), (side * 0.19, 0.6, 0.53), (side * 0.19, 0.6, 0.62)], [0.03, 0.022, 0.005], LINEN, 5)
            limb(one, [(side * 0.11, 0.3, 0.45), (side * 0.11, 0.31, 0.22), (side * 0.11, 0.3, 0.03)], [0.07, 0.04, 0.035], (side * 0.11, 0.3, 0.45), 0.0 if side > 0 else 0.5, FUR, DARK, 0.5)
            limb(one, [(side * 0.1, -0.34, 0.45), (side * 0.1, -0.38, 0.22), (side * 0.1, -0.36, 0.03)], [0.075, 0.04, 0.035], (side * 0.1, -0.34, 0.45), 0.5 if side > 0 else 0.0, FUR, DARK, 0.5)
        with one.move(SWING, (0, -0.5, 0.58), 0.2, 0.25):
            one.tube([(0, -0.5, 0.58), (0, -0.57, 0.36)], [0.022, 0.012], TAR, 4)
        k.stamp(one, x, y, 0, yaw=yaw, scale=size, phase=phase)

    beast(-0.38, 0.35, 0.0, 0.82)
    beast(0.32, 0.12, 0.37, 0.9, 0.12)
    beast(-0.28, -0.62, 0.64, 0.86, -0.08)
    beast(0.46, -0.8, 0.2, 0.7)
    return k


def llamas():
    k = Kit()

    def beast(x, y, phase, coat, load):
        one = Kit()
        one.sculpt([[((0, 0.22, 0.56), 0.13), ((0, -0.26, 0.56), 0.125)], [((0, 0.26, 0.6), 0.09), ((0, 0.36, 0.95), 0.06)], [((0, 0.38, 0.98), 0.065), ((0, 0.5, 0.95), 0.04)]], coat, 0.034, 360)
        for side in (-1, 1):
            one.cone(0.022, 0.003, 0.11, (side * 0.035, 0.36, 1.02), coat, 4)
            one.box((0.09, 0.3, 0.2), (side * 0.15, -0.02, 0.62), load, 0.85, bevel=0.02)
            for y0, turn in ((0.2, 0.0), (-0.26, 0.5)):
                limb(one, [(side * 0.07, y0, 0.48), (side * 0.07, y0 + 0.01, 0.24), (side * 0.07, y0, 0.03)], [0.045, 0.026, 0.022], (side * 0.07, y0, 0.48), turn + (0.5 if side > 0 else 0), coat, DARK, 0.4)
        one.box((0.22, 0.26, 0.03), (0, -0.02, 0.7), RED)
        k.stamp(one, x, y, 0, scale=0.8, phase=phase)

    beast(-0.22, 0.62, 0.0, LINEN, RED)
    beast(0.2, 0.12, 0.4, "#8a6a43", OCHRE)
    beast(-0.24, -0.5, 0.7, PLASTER, TILE)
    k.stamp(person(RED, "bare", cloak=OCHRE, weapon=None), 0.32, 0.85, 0, scale=0.72)
    k.stamp(person("#416080", "bare", cloak=RED), 0.34, -0.8, 0, scale=0.72, phase=0.4)
    return k


def liberty():
    k = Kit(building=True)
    k.lathe([(0.72, 0), (0.72, 0.16), (0.6, 0.16)], (0, 0, 0), STONE, 11)
    k.box((0.56, 0.56, 0.34), (0, 0, 0.33), STONE, 0.86)
    k.box((0.46, 0.46, 0.06), (0, 0, 0.52), MARBLE)
    k.box((0.34, 0.34, 0.24), (0, 0, 0.67), STONE, 0.92)
    k.box((0.38, 0.38, 0.05), (0, 0, 0.81), MARBLE)
    k.lathe([(0.15, 0), (0.135, 0.2), (0.11, 0.42), (0.12, 0.56), (0.06, 0.64), (0.035, 0.67)], (0, 0, 0.83), VERDIGRIS, 14, 0.2, crease=60)
    for i in range(9):
        a = i * math.tau / 9
        k.tube([(math.cos(a) * 0.148, math.sin(a) * 0.148, 0.84), (math.cos(a + 0.2) * 0.12, math.sin(a + 0.2) * 0.12, 1.2)], [0.02, 0.012], "#94a98f", 4)
    k.ball((0.055, 0.06, 0.072), (0, 0.01, 1.56), VERDIGRIS, 2)
    for i in range(7):
        a = math.pi * (i + 0.5) / 7
        k.tube([(math.cos(a) * 0.05, 0.02, 1.59 + math.sin(a) * 0.04), (math.cos(a) * 0.13, 0.02, 1.59 + math.sin(a) * 0.13)], [0.013, 0.003], VERDIGRIS, 4)
    k.tube([(-0.09, 0, 1.44), (-0.15, 0.02, 1.62), (-0.16, 0.03, 1.8)], [0.045, 0.035, 0.022], VERDIGRIS, 7)
    k.lathe([(0.015, 0), (0.02, 0.06), (0.05, 0.1), (0.05, 0.12)], (-0.16, 0.03, 1.8), VERDIGRIS, 9)
    k.lathe([(0.03, 0), (0.034, 0.05), (0.004, 0.13)], (-0.16, 0.03, 1.92), "#e5c477", 8, 0.9)
    k.tube([(0.1, 0, 1.43), (0.15, 0.05, 1.3), (0.1, 0.12, 1.24)], [0.045, 0.036, 0.022], VERDIGRIS, 7)
    k.box((0.05, 0.12, 0.17), (0.13, 0.12, 1.29), "#94a98f", rot=(0, 0.2, 0.2))
    for x, y in ((-0.5, 0.38), (0.52, 0.3), (0.45, -0.45)):
        tree(k, x, y, 0.5)
    return k


def berlinwall(breached=True):
    k = Kit(building=True)
    for i in range(11):
        if breached and i == 6:
            continue
        x = -1.0 + i * 0.2
        k.box((0.19, 0.06, 0.5), (x, 0, 0.25), "#a89a7c")
        k.box((0.19, 0.24, 0.05), (x, 0.0, 0.025), STONE)
        k.tube([(x - 0.095, 0, 0.51), (x + 0.095, 0, 0.51)], 0.045, LINEN, 7)
        k.box((0.13, 0.012, 0.16 + 0.05 * (i % 3)), (x, 0.034, 0.18), (RED, "#416080", OCHRE, VERDIGRIS)[i % 4] if breached else "#cfc1a0")
    k.box((0.07, 0.07, 0.9), (-0.62, -0.5, 0.45), STONE)
    k.box((0.32, 0.32, 0.2), (-0.62, -0.5, 1.0), PLASTER)
    k.box((0.34, 0.34, 0.08), (-0.62, -0.5, 0.98), DARK)
    k.box((0.4, 0.4, 0.04), (-0.62, -0.5, 1.12), SLATE)
    if not breached:
        k.tube([(-1.1, 0, 0.62), (-0.55, 0.02, 0.6), (0, 0, 0.63), (0.55, 0.02, 0.6), (1.1, 0, 0.62)], 0.012, DARK, 4, 0.6)
        for x, y, yaw in ((-0.2, -0.42, 0.4), (0.5, -0.5, -0.3), (0.3, 0.55, 3.0)):
            k.stamp(person("#4a4037", "bare", trousers=DARK, stride=0.3), x, y, 0, yaw=yaw, scale=0.34)
        return k
    k.box((0.19, 0.06, 0.5), (0.2, 0.3, 0.08), "#a89a7c", rot=(1.35, 0, 0.3))
    for i, (x, y) in enumerate(((0.05, 0.42), (0.3, 0.62), (-0.3, 0.45), (0.62, 0.38), (0.45, -0.2), (0.12, -0.25))):
        k.stamp(person((RED, "#416080", OCHRE, LEATHER, LINEN, "#577867")[i], "bare", trousers=DARK, stride=0.3), x, y, 0, yaw=i * 1.3, scale=0.34, phase=i * 0.17)
    for i in (2, 4, 8):
        k.stamp(person((OCHRE, RED, "#416080")[i % 3], "bare", trousers=DARK, stride=0), -1.0 + i * 0.2, 0, 0.54, yaw=i, scale=0.34)
    return k


def clipper():
    k = Kit()
    hull(k, 2.1, 0.36, 0.3, TAR, 0.75, 0.45, 0.2, 0.7, OCHRE, LINEN)
    for y, tall, width in ((0.55, 1.6, 0.66), (0.0, 1.75, 0.72), (-0.55, 1.45, 0.58)):
        mast(k, y, 0.1, tall)
        z = 0.34
        for level in range(4):
            height = tall * (0.27, 0.23, 0.19, 0.14)[level]
            square(k, y + 0.03, z, width * (1 - level * 0.19), height, LINEN, 0.16, 0.84)
            z += height + 0.015
    k.tube([(0, 1.0, 0.34), (0, 1.45, 0.52)], 0.018, WOOD, 5)
    for reach, top in ((1.12, 0.95), (1.28, 1.15), (1.42, 1.3)):
        with k.move(CLOTH, (0, 0.6, top), 0, 0.12):
            k.sheet(lambda u, v, reach=reach, top=top: (0.03 * math.sin(math.pi * u), reach + (0.6 - reach) * v * (0.4 + 0.6 * u), 0.42 + (top - 0.42) * v * u + 0.05 * u), 3, 3, LINEN, 0.008)
    k.tube([(0, -0.6, 0.45), (0, -1.05, 0.55)], 0.016, WOOD, 5)
    with k.move(CLOTH, (0, -0.6, 0.9), 0, 0.15):
        k.sheet(lambda u, v: (0.04 * math.sin(math.pi * u), -0.6 - u * 0.42 * (1 - v * 0.35), 0.48 + v * 0.62 + u * 0.06), 3, 4, LINEN, 0.008)
    return k


def saloon():
    k = Kit(building=True)
    for side in (-1, 1):
        for i, (width, tall, tone) in enumerate(((0.42, 0.62, PLASTER), (0.5, 0.5, WOOD), (0.38, 0.7, TILE), (0.46, 0.54, LINEN))):
            y = -0.78 + i * 0.52
            with k.at(side * 0.55, y, 0, yaw=-side * math.pi / 2):
                k.box((width, 0.5, tall * 0.72), (0, -0.05, tall * 0.36), tone)
                k.box((width * 1.02, 0.04, tall), (0, 0.2, tall / 2), tone)
                k.box((width * 1.08, 0.07, 0.04), (0, 0.2, tall), DARK)
                gable(k, width, 0.5, 0.14, (0, -0.06, tall * 0.72), SLATE)
                k.box((width * 1.02, 0.2, 0.025), (0, 0.31, 0.32), WOOD)
                for x in (-0.45, 0.45):
                    k.tube([(x * width, 0.39, 0), (x * width, 0.39, 0.32)], 0.012, WOOD, 4)
                k.box((0.1, 0.02, 0.2), (0, 0.225, 0.12), DARK)
                for x in (-0.13, 0.13):
                    k.box((0.06, 0.02, 0.08), (x, 0.225, tall * 0.74), DARK)
    k.stamp(ox(), -0.09, 0.35, 0, scale=0.3)
    k.stamp(ox("#8a6a43"), 0.09, 0.35, 0, scale=0.3, phase=0.4)
    k.box((0.2, 0.36, 0.09), (0, 0.0, 0.14), WOOD)
    k.prism([(math.cos(math.pi * i / 6) * 0.12, math.sin(math.pi * i / 6) * 0.17) for i in range(7)], 0.38, (0, 0.0, 0.18), LINEN)
    for x in (-0.12, 0.12):
        for y in (-0.12, 0.13):
            k.lathe([(0.08, -0.012), (0.08, 0.012)], (x, y, 0.08), WOOD, 12, rot=(0, math.pi / 2, 0))
    k.stamp(person(LEATHER, "bare", stride=0), 0.2, -0.45, 0, yaw=1, scale=0.3)
    return k


MODELS = {
    "tipis": tipis,
    "bison": bison,
    "llamas": llamas,
    "liberty": liberty,
    "berlinwall": berlinwall,
    "deathstrip": lambda: berlinwall(False),
    "clipper": clipper,
    "saloon": saloon,
}
