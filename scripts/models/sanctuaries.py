import math

from beings import DARK, GOLD, OCHRE, RED, WOOD
from kit import Kit
from places import (
    MARBLE,
    MUD,
    PLASTER,
    SAND,
    SLATE,
    STONE,
    TILE,
    colonnade,
    gable,
    house,
    spire,
)

BLUE_BRICK = "#33505a"


def temple():
    k = Kit(building=True)
    for i in range(3):
        k.box((1.62 - i * 0.12, 2.22 - i * 0.12, 0.07), (0, 0, 0.035 + i * 0.07), STONE)
    colonnade(k, 1.14, 1.76, 0.72, 6, 9, 0.21)
    k.box((0.72, 1.3, 0.7), (0, 0, 0.56), "#a8977a")
    k.box((1.32, 1.94, 0.13), (0, 0, 0.995), MARBLE)
    for i in range(9):
        k.box((0.05, 1.96, 0.06), (-0.56 + i * 0.14, 0, 1.0), RED)
    gable(k, 1.42, 2.02, 0.34, (0, 0, 1.06), MARBLE)
    gable(k, 1.5, 1.94, 0.35, (0, 0, 1.085), TILE)
    for y in (-1.0, 1.0):
        k.ball(0.05, (0, y, 1.46), GOLD, 1, metal=0.9)
    return k


def pyramids():
    k = Kit(building=True)
    for x, y, size in ((0.1, 0.3, 1.5), (-0.95, -0.55, 1.1), (0.95, -0.75, 0.66)):
        for i in range(12):
            t = i / 12
            k.box((size * (1 - t), size * (1 - t), size * 0.64 / 12 + 0.002), (x, y, size * 0.64 * (t + 1 / 24)), SAND, 0.965)
    k.sculpt([[((-0.02, 1.32, 0.1), 0.11), ((-0.02, 1.62, 0.1), 0.1)], [((-0.02, 1.7, 0.16), 0.09), ((-0.02, 1.72, 0.3), 0.075)], [((-0.1, 1.78, 0.04), 0.035), ((-0.1, 2.02, 0.03), 0.03)], [((0.06, 1.78, 0.04), 0.035), ((0.06, 2.02, 0.03), 0.03)]], "#a88a58", 0.026, 420)
    return k


def ziggurat():
    k = Kit(building=True)
    for index, (size, z, height, color) in enumerate(((2.1, 0, 0.42, MUD), (1.5, 0.42, 0.34, "#8e6138"), (1.0, 0.76, 0.28, MUD), (0.5, 1.04, 0.26, BLUE_BRICK))):
        k.box((size, size * 0.82, height), (0, 0, z + height / 2), color, 0.92)
        for i in range(7 - index * 2):
            across = (i - (6 - index * 2) / 2) * size / (7.5 - index * 2)
            for side in (-1, 1):
                k.box((0.07, 0.06, height), (across, side * size * 0.4, z + height / 2), color)
    k.prism([(0.4, 0), (1.55, 0), (0.62, 0.74), (0.4, 0.76)], 0.3, (0, 0, 0), "#b08a58", (0, 0, math.pi / 2))
    for side in (-1, 1):
        k.prism([(0, 0), (side * 0.95, 0), (0, 0.42)], 0.2, (side * 0.15, 0.92, 0), "#b08a58")
    return k


def dome(k, at, radius, color, spike=True, bulb=1.0):
    profile = [(radius, 0), (radius * 1.03 * bulb, radius * 0.3), (radius * 0.86 * bulb, radius * 0.72), (radius * 0.45, radius * 1.05), (radius * 0.08, radius * 1.24)]
    k.lathe(profile, at, color, 18, 0.35, crease=60)
    if spike:
        k.cone(radius * 0.05, 0.003, radius * 0.45, (at[0], at[1], at[2] + radius * 1.2), GOLD, 6, metal=0.95)


def minaret(k, x, y, height, color=PLASTER, cap=SLATE):
    k.lathe([(0.08, 0), (0.062, height * 0.62), (0.1, height * 0.64), (0.1, height * 0.67), (0.05, height * 0.68), (0.045, height * 0.84)], (x, y, 0), color, 10)
    k.cone(0.062, 0.004, height * 0.2, (x, y, height * 0.84), cap, 10, metal=0.3)


def mosque():
    k = Kit(building=True)
    k.box((1.3, 1.2, 0.5), (0, -0.2, 0.25), PLASTER)
    k.box((1.0, 0.9, 0.2), (0, -0.2, 0.58), PLASTER)
    k.lathe([(0.42, 0), (0.42, 0.16)], (0, -0.2, 0.66), PLASTER, 16)
    dome(k, (0, -0.2, 0.82), 0.41, "#3d5b57")
    for x in (-0.46, 0.46):
        for y in (-0.66, 0.26):
            dome(k, (x, y, 0.5), 0.16, "#3d5b57")
    for x, y in ((-0.85, 0.52), (0.85, 0.52), (-0.85, -0.92), (0.85, -0.92)):
        minaret(k, x, y, 1.62)
    k.prism([(-0.2, 0), (0.2, 0), (0.2, 0.42), (0, 0.6), (-0.2, 0.42)], 0.1, (0, 0.42, 0), "#a88f63")
    k.prism([(-0.12, 0), (0.12, 0), (0.12, 0.3), (0, 0.44), (-0.12, 0.3)], 0.03, (0, 0.48, 0), DARK)
    return k


def mudmosque():
    k = Kit(building=True)
    k.box((1.7, 0.95, 0.62), (0, 0, 0.31), MUD, 0.94)
    for x, height in ((-0.5, 1.05), (0, 1.35), (0.5, 1.05)):
        k.box((0.34, 0.3, height), (x, 0.44, height / 2), MUD, 0.62)
        k.cone(0.07, 0.02, 0.2, (x, 0.44, height), MUD, 7)
        for level in range(1, 4):
            for side in (-0.07, 0.07):
                k.tube([(x + side, 0.42, height * level * 0.22), (x + side, 0.7, height * level * 0.22)], 0.013, WOOD, 4)
    for i in range(9):
        k.cone(0.05, 0.015, 0.2, (-0.8 + i * 0.2, -0.45, 0.6), MUD, 6)
    for x, y in ((-1.15, -0.4), (1.15, 0.2), (1.05, -0.6)):
        house(k, x, y, 0.36, 0.34, 0.3, MUD, flat=True)
    return k


def cathedral():
    k = Kit(building=True)
    k.box((0.5, 1.7, 0.72), (0, -0.2, 0.36), STONE)
    gable(k, 0.56, 1.72, 0.36, (0, -0.2, 0.72), SLATE)
    k.box((1.24, 0.42, 0.7), (0, -0.4, 0.35), STONE)
    with k.at(0, -0.4, 0.7, yaw=math.pi / 2):
        gable(k, 0.46, 1.26, 0.32, (0, 0, 0), SLATE)
    k.lathe([(0.27, 0), (0.27, 0.62), (0.02, 0.86)], (0, -1.05, 0), STONE, 12)
    for x in (-0.24, 0.24):
        spire(k, x, 0.72, 0.27, 1.18, SLATE)
        k.prism([(-0.04, 0), (0.04, 0), (0.04, 0.24), (0, 0.32), (-0.04, 0.24)], 0.02, (x, 0.86, 0.78), DARK)
    k.cone(0.09, 0.004, 0.78, (0, -0.4, 1.0), SLATE, 6)
    k.lathe([(0.1, 0), (0.1, 0.02)], (0, 0.67, 0.86), "#33505a", 14, rot=(-math.pi / 2, 0, 0))
    k.box((0.24, 0.12, 0.72), (0, 0.66, 0.5), STONE)
    k.prism([(-0.08, 0), (0.08, 0), (0.08, 0.22), (0, 0.36), (-0.08, 0.22)], 0.02, (0, 0.73, 0), DARK)
    for i in range(5):
        for side in (-1, 1):
            k.box((0.05, 0.05, 0.62), (side * 0.43, -0.95 + i * 0.36, 0.31), STONE, 0.6)
            k.box((0.22, 0.035, 0.04), (side * 0.34, -0.95 + i * 0.36, 0.62), STONE, 1, (0, side * 0.6, 0))
    return k


def pagoda():
    k = Kit(building=True)
    k.box((1.35, 1.35, 0.14), (0, 0, 0.07), STONE, 0.94)
    z, size = 0.14, 0.72
    for level in range(5):
        k.box((size, size, 0.25), (0, 0, z + 0.125), RED)
        for x in (-1, 0, 1):
            for y in (-1, 1):
                k.box((0.035, 0.03, 0.25), (x * size * 0.42, y * size * 0.5, z + 0.125), OCHRE)
        roof = size * 0.92
        k.lathe([(roof, 0.05), (roof * 0.72, 0.045), (size * 0.5, 0.13), (size * 0.42, 0.17)], (0, 0, z + 0.22), SLATE, 4, 0.1, rot=(0, 0, math.pi / 4), crease=20)
        z += 0.36
        size *= 0.83
    k.lathe([(0.05, 0), (0.03, 0.1), (0.06, 0.15), (0.025, 0.2), (0.045, 0.26), (0.005, 0.5)], (0, 0, z), GOLD, 8, 0.95)
    return k


def steppyramid():
    k = Kit(building=True)
    for i in range(6):
        size = 1.8 - i * 0.24
        k.box((size, size, 0.19), (0, 0, 0.095 + i * 0.19), "#94856a", 0.94)
    for turn in range(4):
        with k.at(yaw=turn * math.pi / 2):
            k.box((0.36, 1.35, 0.07), (0, 0.62, 0.56), "#aa9a78", 1, (-0.86, 0, 0))
    k.box((0.5, 0.42, 0.26), (0, 0, 1.27), "#94856a")
    k.box((0.56, 0.48, 0.05), (0, 0, 1.42), RED)
    k.box((0.34, 0.1, 0.24), (0, 0, 1.55), "#aa9a78")
    k.box((0.14, 0.02, 0.18), (0, 0.215, 1.23), DARK)
    return k


def stupa():
    k = Kit(building=True)
    k.box((1.7, 1.7, 0.16), (0, 0, 0.08), SAND, 0.96)
    k.lathe([(0.72, 0), (0.72, 0.16), (0.64, 0.18), (0.63, 0.42), (0.5, 0.72), (0.26, 0.9), (0.02, 0.96)], (0, 0, 0.16), PLASTER, 22, crease=60)
    k.box((0.26, 0.26, 0.16), (0, 0, 1.17), SAND)
    for i in range(4):
        k.lathe([(0.17 - i * 0.035, 0), (0.17 - i * 0.035, 0.03)], (0, 0, 1.3 + i * 0.08), GOLD, 12, 0.9)
    k.cone(0.03, 0.004, 0.42, (0, 0, 1.25), GOLD, 6, metal=0.9)
    for turn in range(4):
        with k.at(yaw=turn * math.pi / 2):
            for x in (-0.13, 0.13):
                k.box((0.05, 0.05, 0.62), (x, 0.9, 0.31), "#8b5a38")
            for z in (0.48, 0.58):
                k.box((0.46, 0.045, 0.045), (0, 0.9, z), "#8b5a38")
    return k


MODELS = {
    "stupa": stupa,
    "temple": temple,
    "pyramids": pyramids,
    "ziggurat": ziggurat,
    "mosque": mosque,
    "mudmosque": mudmosque,
    "cathedral": cathedral,
    "pagoda": pagoda,
    "steppyramid": steppyramid,
}
