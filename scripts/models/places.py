import math

from beings import DARK, GOLD, LINEN, OCHRE, RED, WOOD
from flames import blaze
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
    k = Kit(building=True)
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


def village(wall=PLASTER, roof=TILE, flat=False, count=11, seed=1.0, tall=0.0):
    k = Kit(building=True)
    for i in range(count):
        radius = 0.08 + 0.23 * math.sqrt(i)
        a = i * 2.4 + seed
        size = 0.29 + 0.07 * math.sin(i * 5.1)
        house(k, radius * math.cos(a), radius * math.sin(a), size, size * 1.35, 0.22 + 0.09 * math.sin(i * 3.3 + 1) + (tall if i < 4 else 0), wall, roof, a * 1.3, flat)
    return k


def spire(k, x, y, width, height, roof, color=STONE):
    k.box((width, width, height), (x, y, height / 2), color)
    k.cone(width * 0.66, 0.006, width * 2.2, (x, y, height), roof, 4, (0, 0, math.pi / 4))


def town():
    k = village(PLASTER, TILE, count=13, seed=0.6)
    spire(k, 0, 0, 0.2, 0.72, SLATE)
    ring = [(1.16 * math.cos(i * math.tau / 7), 1.16 * math.sin(i * math.tau / 7)) for i in range(7)]
    for a, b in zip(ring, ring[1:] + ring[:1]):
        rampart(k, a, b, 0.26, width=0.07)
        tower(k, a[0], a[1], 0.09, 0.36, sides=8)
    return k


def huts():
    k = Kit(building=True)
    for x, y, size in ((0, 0.1, 0.36), (-0.7, 0.35, 0.28), (0.66, 0.42, 0.3), (-0.5, -0.5, 0.31), (0.45, -0.55, 0.28)):
        k.lathe([(size, 0), (size * 0.97, size * 0.95)], (x, y, 0), MUD, 14)
        k.cone(size * 1.36, 0.02, size * 1.25, (x, y, size * 0.85), "#8b7142", 14)
        k.box((size * 0.42, 0.03, size * 0.72), (x, y + size * 0.98, size * 0.36), DARK)
    for i in range(3):
        with k.move(SMOKE, (0.05, -0.1, 0.35), i / 3, 0.7):
            k.ball(0.09, (0.05, -0.1, 0.35), "#a39a88", 1)
    return k


def yurts():
    k = Kit(building=True)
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
    k = Kit(building=True)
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
    k = Kit(building=True)
    stops = [(-1.6, -0.35), (-0.55, 0.12), (0.5, -0.16), (1.6, 0.3)]
    for a, b in zip(stops, stops[1:]):
        rampart(k, a, b, 0.36, "#8d7f68", 0.22)
    for x, y in stops:
        k.box((0.36, 0.36, 0.62), (x, y, 0.31), "#8d7f68", 0.9)
        k.box((0.4, 0.4, 0.08), (x, y, 0.65), "#8d7f68")
    return k


def factory():
    k = Kit(building=True)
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
    k = Kit(building=True)
    for i in range(17):
        radius = 0.27 * math.sqrt(i)
        a = i * 2.4
        height = max(0.2, 1.25 - radius * 0.95 + 0.28 * math.sin(i * 4.7))
        size = 0.2 + 0.05 * math.sin(i * 2.2)
        k.box((size, size, height), (radius * math.cos(a), radius * math.sin(a), height / 2), ["#8a8272", "#6f6a5f", "#a2967c"][i % 3])
        if i < 5:
            k.box((size * 0.6, size * 0.6, 0.16), (radius * math.cos(a), radius * math.sin(a), height + 0.08), "#8a8272")
    return k


def lighthouse():
    k = Kit(building=True)
    k.box((1.0, 1.0, 0.24), (0, 0, 0.12), STONE, 0.93)
    k.box((0.56, 0.56, 0.92), (0, 0, 0.7), MARBLE, 0.82)
    k.lathe([(0.24, 0), (0.2, 0.42), (0.23, 0.44)], (0, 0, 1.16), MARBLE, 8)
    k.lathe([(0.14, 0), (0.13, 0.26), (0.17, 0.28), (0.17, 0.31)], (0, 0, 1.6), MARBLE, 12)
    blaze(k, 0, 0, 1.92, 0.13)
    return k


MODELS = {
    "lighthouse": lighthouse,
    "castle": castle,
    "village": lambda: village(MUD, MUD, flat=True, count=12, seed=0.2, tall=0.12),
    "town": town,
    "huts": huts,
    "yurts": yurts,
    "palace": palace,
    "wall": wall,
    "factory": factory,
    "modern": modern,
}
