import math

from beings import DARK, GOLD, LINEN, OCHRE, RED, WOOD
from kit import CLOTH, SMOKE, Kit

MARBLE, STONE, SAND, TILE = "#cfc2a4", "#9a8b71", "#b89a68", "#8b4a2f"
MUD, SLATE, PLASTER = "#a07a4c", "#4b4d4c", "#c2ae86"


def gable(k, width, depth, rise, at, color):
    k.prism([(-width / 2, 0), (width / 2, 0), (0, rise)], depth, at, color)


def house(k, x, y, width, depth, height, wall=PLASTER, roof=TILE, yaw=0.0, flat=False):
    with k.at(x, y, 0, yaw=yaw):
        k.box((width, depth, height), (0, 0, height / 2), wall)
        if flat:
            k.box((width * 1.04, depth * 1.04, 0.03), (0, 0, height), wall)
        else:
            gable(k, width * 1.14, depth * 1.1, width * 0.42, (0, 0, height), roof)
        k.box((width * 0.2, 0.01, height * 0.5), (0, depth / 2, height * 0.25), DARK)


def colonnade(k, width, depth, height, across, along, base, color=MARBLE):
    spots = {(-width / 2 + i * width / (across - 1), y) for i in range(across) for y in (-depth / 2, depth / 2)}
    spots |= {(x, -depth / 2 + i * depth / (along - 1)) for i in range(along) for x in (-width / 2, width / 2)}
    for x, y in sorted(spots):
        k.lathe([(0.062, 0), (0.05, 0.03), (0.045, height - 0.07), (0.07, height - 0.02), (0.07, height)], (x, y, base), color, 9)


def temple():
    k = Kit()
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
    k = Kit()
    for x, y, size in ((0.1, 0.3, 1.5), (-0.95, -0.55, 1.1), (0.95, -0.75, 0.66)):
        for i in range(12):
            t = i / 12
            k.box((size * (1 - t), size * (1 - t), size * 0.64 / 12 + 0.002), (x, y, size * 0.64 * (t + 1 / 24)), SAND, 0.965)
    k.sculpt([[((-0.02, 1.32, 0.1), 0.11), ((-0.02, 1.62, 0.1), 0.1)], [((-0.02, 1.7, 0.16), 0.09), ((-0.02, 1.72, 0.3), 0.075)], [((-0.1, 1.78, 0.04), 0.035), ((-0.1, 2.02, 0.03), 0.03)], [((0.06, 1.78, 0.04), 0.035), ((0.06, 2.02, 0.03), 0.03)]], "#a88a58", 0.026, 420)
    return k


def ziggurat():
    k = Kit()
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


BLUE_BRICK = "#33505a"


def dome(k, at, radius, color, spike=True, bulb=1.0):
    profile = [(radius, 0), (radius * 1.03 * bulb, radius * 0.3), (radius * 0.86 * bulb, radius * 0.72), (radius * 0.45, radius * 1.05), (radius * 0.08, radius * 1.24)]
    k.lathe(profile, at, color, 18, 0.35, crease=60)
    if spike:
        k.cone(radius * 0.05, 0.003, radius * 0.45, (at[0], at[1], at[2] + radius * 1.2), GOLD, 6, metal=0.95)


def minaret(k, x, y, height, color=PLASTER, cap=SLATE):
    k.lathe([(0.08, 0), (0.062, height * 0.62), (0.1, height * 0.64), (0.1, height * 0.67), (0.05, height * 0.68), (0.045, height * 0.84)], (x, y, 0), color, 10)
    k.cone(0.062, 0.004, height * 0.2, (x, y, height * 0.84), cap, 10, metal=0.3)


def mosque():
    k = Kit()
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
    k = Kit()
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


def spire(k, x, y, width, height, roof, color=STONE):
    k.box((width, width, height), (x, y, height / 2), color)
    k.cone(width * 0.66, 0.006, width * 2.2, (x, y, height), roof, 4, (0, 0, math.pi / 4))


def cathedral():
    k = Kit()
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
    k = Kit()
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


def tower(k, x, y, radius, height, color=STONE, roof=None, sides=12):
    k.lathe([(radius * 1.12, 0), (radius, 0.08), (radius, height), (radius * 1.16, height + 0.04), (radius * 1.16, height + 0.12)], (x, y, 0), color, sides)
    if roof:
        k.cone(radius * 1.3, 0.004, radius * 2.3, (x, y, height + 0.12), roof, sides)
        return
    for i in range(6):
        a = i * math.tau / 6
        k.box((radius * 0.42, radius * 0.3, 0.1), (x + math.cos(a) * radius, y + math.sin(a) * radius, height + 0.16), color, 1, (0, 0, a + math.pi / 2))


def rampart(k, a, b, height, color=STONE, width=0.13):
    dx, dy = b[0] - a[0], b[1] - a[1]
    length, yaw = math.hypot(dx, dy), math.atan2(dy, dx)
    with k.at((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0, yaw=yaw):
        k.box((length, width, height), (0, 0, height / 2), color)
        count = max(2, int(length / 0.17))
        for i in range(count):
            for side in (-1, 1):
                k.box((length / count * 0.52, 0.03, 0.09), ((i + 0.5) / count * length - length / 2, side * width * 0.42, height + 0.045), color)


def castle():
    k = Kit()
    corners = [(-0.75, -0.62), (0.75, -0.62), (0.75, 0.62), (-0.75, 0.62)]
    for a, b in zip(corners, corners[1:] + corners[:1]):
        rampart(k, a, b, 0.5)
    for x, y in corners:
        tower(k, x, y, 0.19, 0.72, roof=SLATE)
    for x in (-0.18, 0.18):
        tower(k, x, 0.66, 0.13, 0.68)
    k.prism([(-0.09, 0), (0.09, 0), (0.09, 0.2), (0, 0.32), (-0.09, 0.2)], 0.04, (0, 0.7, 0), DARK)
    k.box((0.56, 0.52, 1.08), (-0.08, -0.12, 0.54), STONE, 0.95)
    for x in (-0.34, 0.18):
        for y in (-0.36, 0.12):
            tower(k, x, y, 0.075, 1.14, sides=8)
    k.tube([(-0.08, -0.12, 1.05), (-0.08, -0.12, 1.6)], 0.012, WOOD, 5)
    with k.move(CLOTH, (-0.08, -0.12, 1.55), 0, 0.3):
        k.sheet(lambda u, v: (-0.08 + u * 0.42, -0.12, 1.58 - v * 0.22), 6, 2, RED, 0.012)
    return k


def steppyramid():
    k = Kit()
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


def village(wall=PLASTER, roof=TILE, flat=False, count=11, seed=1.0, tall=0.0):
    k = Kit()
    for i in range(count):
        radius = 0.08 + 0.23 * math.sqrt(i)
        a = i * 2.4 + seed
        size = 0.29 + 0.07 * math.sin(i * 5.1)
        house(k, radius * math.cos(a), radius * math.sin(a), size, size * 1.35, 0.22 + 0.09 * math.sin(i * 3.3 + 1) + (tall if i < 4 else 0), wall, roof, a * 1.3, flat)
    return k


def town():
    k = village(PLASTER, TILE, count=13, seed=0.6)
    spire(k, 0, 0, 0.2, 0.72, SLATE)
    ring = [(1.16 * math.cos(i * math.tau / 7), 1.16 * math.sin(i * math.tau / 7)) for i in range(7)]
    for a, b in zip(ring, ring[1:] + ring[:1]):
        rampart(k, a, b, 0.26, width=0.07)
        tower(k, a[0], a[1], 0.09, 0.36, sides=8)
    return k


def huts():
    k = Kit()
    for x, y, size in ((0, 0.1, 0.36), (-0.7, 0.35, 0.28), (0.66, 0.42, 0.3), (-0.5, -0.5, 0.31), (0.45, -0.55, 0.28)):
        k.lathe([(size, 0), (size * 0.97, size * 0.95)], (x, y, 0), MUD, 14)
        k.cone(size * 1.36, 0.02, size * 1.25, (x, y, size * 0.85), "#8b7142", 14)
        k.box((size * 0.42, 0.03, size * 0.72), (x, y + size * 0.98, size * 0.36), DARK)
    for i in range(3):
        with k.move(SMOKE, (0.05, -0.1, 0.35), i / 3, 0.7):
            k.ball(0.09, (0.05, -0.1, 0.35), "#a39a88", 1)
    return k


def yurts():
    k = Kit()
    for x, y, size in ((0, 0, 0.46), (-0.95, 0.4, 0.33), (0.9, 0.35, 0.35), (0.5, -0.8, 0.3), (-0.65, -0.7, 0.32)):
        k.lathe([(size, 0), (size, size * 0.72), (size * 0.26, size * 1.18), (size * 0.2, size * 1.22)], (x, y, 0), LINEN, 16)
        for z in (0.2, 0.55):
            k.lathe([(size * 1.015, 0), (size * 1.015, size * 0.07)], (x, y, size * z), RED, 16)
        k.box((size * 0.42, 0.03, size * 0.66), (x, y + size, size * 0.33), OCHRE)
    k.tube([(0.62, 0.95, 0), (0.62, 0.95, 1.3)], 0.016, WOOD, 5)
    k.sculpt([[((0.62, 0.95, 1.22), 0.06), ((0.62, 0.95, 0.95), 0.03)]], DARK, 0.02, 60)
    k.ball(0.05, (0.62, 0.95, 1.33), GOLD, 1, metal=0.9)
    return k


def palace():
    k = Kit()
    k.box((2.1, 1.7, 0.26), (0, 0, 0.13), SAND, 0.97)
    k.box((0.7, 0.3, 0.05), (0, 0.98, 0.13), SAND, 1, (-0.5, 0, 0))
    for x in range(5):
        for y in range(4):
            px, py = (x - 2) * 0.36, (y - 1.5) * 0.38
            k.lathe([(0.07, 0), (0.05, 0.05), (0.042, 0.8), (0.055, 0.86)], (px, py, 0.26), PLASTER, 9)
            k.box((0.2, 0.08, 0.08), (px, py, 1.16), PLASTER)
    k.box((1.72, 1.42, 0.1), (0, 0, 1.25), WOOD)
    k.box((1.8, 1.5, 0.05), (0, 0, 1.32), RED)
    for x in (-0.86, 0.86):
        k.box((0.24, 0.24, 1.0), (x, 0.72, 0.76), SAND)
    return k


def wall():
    k = Kit()
    stops = [(-1.6, -0.35), (-0.55, 0.12), (0.5, -0.16), (1.6, 0.3)]
    for a, b in zip(stops, stops[1:]):
        rampart(k, a, b, 0.36, "#8d7f68", 0.22)
    for x, y in stops:
        k.box((0.36, 0.36, 0.62), (x, y, 0.31), "#8d7f68", 0.9)
        k.box((0.4, 0.4, 0.08), (x, y, 0.65), "#8d7f68")
    return k


def factory():
    k = Kit()
    for i in range(3):
        k.box((0.46, 1.15, 0.46), (-0.46 + i * 0.46, 0, 0.23), "#74432f")
        k.prism([(-0.23, 0), (0.23, 0), (-0.23, 0.26)], 1.15, (-0.46 + i * 0.46, 0, 0.46), SLATE)
    for i in range(4):
        k.box((0.012, 0.16, 0.2), (0.695, -0.42 + i * 0.28, 0.24), DARK)
    for index, (x, y, height) in enumerate(((-0.95, 0.3, 1.5), (-0.95, -0.35, 1.25), (0.98, -0.45, 1.35))):
        k.lathe([(0.12, 0), (0.075, height), (0.095, height + 0.04)], (x, y, 0), "#74432f", 12)
        for i in range(4):
            with k.move(SMOKE, (x, y, height), i / 4 + index * 0.13, 1.0):
                k.ball(0.15, (x, y, height), "#7d7467", 1)
    house(k, 0.15, 0.95, 0.3, 0.4, 0.26, "#74432f", SLATE)
    house(k, -0.4, 0.95, 0.3, 0.4, 0.26, "#74432f", SLATE)
    return k


def modern():
    k = Kit()
    for i in range(17):
        radius = 0.27 * math.sqrt(i)
        a = i * 2.4
        height = max(0.2, 1.25 - radius * 0.95 + 0.28 * math.sin(i * 4.7))
        size = 0.2 + 0.05 * math.sin(i * 2.2)
        k.box((size, size, height), (radius * math.cos(a), radius * math.sin(a), height / 2), ["#8a8272", "#6f6a5f", "#a2967c"][i % 3])
        if i < 5:
            k.box((size * 0.6, size * 0.6, 0.16), (radius * math.cos(a), radius * math.sin(a), height + 0.08), "#8a8272")
    return k


def stupa():
    k = Kit()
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
    "castle": castle,
    "steppyramid": steppyramid,
    "village": lambda: village(MUD, MUD, flat=True, count=12, seed=0.2, tall=0.12),
    "town": town,
    "huts": huts,
    "yurts": yurts,
    "palace": palace,
    "wall": wall,
    "factory": factory,
    "modern": modern,
}
