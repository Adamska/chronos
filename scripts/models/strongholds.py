import math

from beings import DARK, IRON, LINEN, WOOD
from kit import CLOTH, Kit
from masonry import arch, palm, ring
from places import MARBLE, PLASTER, SAND, TILE, gable, rampart, tower
from ships import galley


def cothon():
    k = Kit(building=True)
    k.lathe([(1.12, 0), (1.12, 0.12), (0.8, 0.12), (0.8, 0.02)], (0, -0.1, 0), SAND, 32)
    k.lathe([(0.8, 0), (0.8, 0.035), (0.002, 0.035)], (0, -0.1, 0), "#23344a", 32)
    for i in range(26):
        a = -math.pi / 2 + math.pi / 2 + (i + 0.5) * math.tau / 26
        if abs(math.atan2(math.sin(a - math.pi / 2), math.cos(a - math.pi / 2))) < 0.2:
            continue
        with k.at(math.cos(a) * 0.93, -0.1 + math.sin(a) * 0.93, 0.12, yaw=a - math.pi / 2):
            k.box((0.17, 0.24, 0.16), (0, 0, 0.08), PLASTER)
            k.box((0.1, 0.01, 0.12), (0, -0.122, 0.06), DARK)
            gable(k, 0.2, 0.28, 0.08, (0, 0, 0.16), TILE)
    k.lathe([(0.34, 0), (0.34, 0.12), (0.26, 0.12), (0.26, 0.34), (0.3, 0.36), (0.3, 0.42), (0.13, 0.42), (0.13, 0.72), (0.17, 0.74), (0.17, 0.8)], (0, -0.1, 0), MARBLE, 20)
    for x, y, _ in ring(12, 0.31):
        k.lathe([(0.018, 0), (0.016, 0.22)], (x, y - 0.1, 0.12), MARBLE, 6)
    for a in (0.4, 1.15, 2.1, 2.9, 4.0, 5.3):
        k.stamp(galley(), math.cos(a) * 0.57, -0.1 + math.sin(a) * 0.57, 0.05, yaw=a, scale=0.13, phase=a)
    for x in (-0.24, 0.24):
        k.box((0.08, 0.62, 0.16), (x, 1.0, 0.08), SAND)
        tower(k, x, 1.28, 0.08, 0.3, SAND, sides=8)
    k.box((0.4, 0.6, 0.035), (0, 1.0, 0.018), "#23344a")
    return k


def elmina():
    k = Kit(building=True)
    k.lathe([(1.2, 0), (1.12, 0.08), (0.98, 0.12)], (0, 0, 0), "#7a6a4c", 13)
    corners = [(-0.78, -0.55), (0.78, -0.55), (0.78, 0.55), (-0.78, 0.55)]
    for a, b in zip(corners, corners[1:] + corners[:1]):
        with k.at(0, 0, 0.1):
            rampart(k, a, b, 0.42, LINEN, 0.1)
    for x, y in corners:
        k.box((0.32, 0.32, 0.5), (x, y, 0.35), LINEN, 0.9)
    k.box((1.0, 0.3, 0.62), (0, -0.28, 0.42), LINEN)
    k.prism([(-0.19, 0), (0.19, 0), (0, 0.15)], 1.06, (0, -0.28, 0.73), TILE, (0, 0, math.pi / 2))
    k.box((0.26, 0.26, 0.95), (0.42, -0.2, 0.58), LINEN)
    k.box((0.3, 0.3, 0.04), (0.42, -0.2, 1.06), TILE)
    for i in range(5):
        for z in (0.36, 0.56):
            k.box((0.07, 0.02, 0.1), (-0.4 + i * 0.16, -0.125, z), DARK)
    arch(k, 0.15, 0.26, (0, 0.61, 0.1), DARK)
    for x in (-0.55, -0.3, 0.3, 0.55):
        with k.at(x, 0.62, 0.56):
            k.lathe([(0.03, 0), (0.02, 0.2)], (0, 0, 0), IRON, 7, 0.7, rot=(-math.pi / 2, 0, 0))
    k.tube([(-0.55, -0.3, 0.7), (-0.55, -0.3, 1.45)], 0.012, WOOD, 5)
    with k.move(CLOTH, (-0.55, -0.3, 1.3), 0, 0.5):
        k.sheet(lambda u, v: (-0.55 + u * 0.32, -0.3, 1.42 - v * 0.2), 5, 2, LINEN, 0.01)
    for x, y in ((-1.0, 0.25), (1.02, -0.2), (0.95, 0.35)):
        palm(k, x, y, 0.95, x)
    return k


def kairouan():
    k = Kit(building=True)
    corners = [(-0.7, -0.95), (0.7, -0.95), (0.7, 0.95), (-0.7, 0.95)]
    for a, b in zip(corners, corners[1:] + corners[:1]):
        rampart(k, a, b, 0.32, SAND, 0.08)
    k.box((1.32, 0.62, 0.36), (0, -0.62, 0.18), PLASTER)
    for x in range(6):
        k.prism([(-0.1, 0), (0.1, 0), (0, 0.07)], 0.6, (-0.55 + x * 0.22, -0.62, 0.36), TILE)
    for y, radius in ((-0.84, 0.14), (-0.38, 0.12)):
        k.box((radius * 2.1, radius * 2.1, 0.16), (0, y, 0.46), PLASTER)
        k.lathe([(radius, 0), (radius * 1.02, 0.05), (radius * 0.7, 0.16), (0.01, 0.23)], (0, y, 0.54), LINEN, 14)
    for side in (-1, 1):
        for i in range(6):
            arch(k, 0.13, 0.2, (side * 0.62, -0.2 + i * 0.19, 0.02), DARK, math.pi / 2, 0.05)
    k.box((0.42, 0.42, 0.72), (0, 0.9, 0.36), SAND, 0.92)
    k.box((0.31, 0.31, 0.28), (0, 0.9, 0.86), SAND)
    k.box((0.21, 0.21, 0.2), (0, 0.9, 1.1), PLASTER)
    k.lathe([(0.1, 0), (0.09, 0.06), (0.01, 0.13)], (0, 0.9, 1.2), LINEN, 10)
    for x, y in ((-0.95, 0.4), (0.95, -0.3)):
        palm(k, x, y, 1.0, y)
    return k


MODELS = {"cothon": cothon, "elmina": elmina, "kairouan": kairouan}
