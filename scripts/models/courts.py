import math

from antiquity import scaffold
from beings import GOLD, LINEN, OCHRE, RED
from kit import Kit
from masonry import arch, hall, ring, stairs, sweep
from places import (
    MARBLE,
    PLASTER,
    SAND,
    TILE,
    gable,
    rampart,
    spire,
    tower,
)


def monastery():
    k = Kit(building=True)
    for side in (-1, 1):
        k.box((0.24, 1.8, 0.34), (side * 0.8, 0, 0.17), "#a3622c")
        k.box((1.4, 0.24, 0.34), (0, side * 0.8, 0.17), "#a3622c")
        for i in range(6):
            arch(k, 0.12, 0.22, (side * 0.677, -0.6 + i * 0.24, 0), yaw=math.pi / 2)
    for i in range(3):
        k.box((0.72 - i * 0.18, 0.72 - i * 0.18, 0.22), (0, -0.1, 0.11 + i * 0.22), "#b57f58", 0.93)
    k.lathe([(0.13, 0), (0.12, 0.16), (0.03, 0.26), (0.01, 0.46)], (0, -0.1, 0.66), PLASTER, 12)
    for x, y, _ in ring(4, 0.5, start=math.pi / 4):
        k.lathe([(0.07, 0), (0.06, 0.12), (0.01, 0.24)], (x, y - 0.1, 0), PLASTER, 9)
    stairs(k, 0.2, 0.3, 0.44, (0, 0.24, 0), SAND)
    return k


def duomo():
    k = Kit(building=True)
    k.box((0.62, 1.5, 0.62), (0, 0.25, 0.31), LINEN)
    gable(k, 0.66, 1.52, 0.2, (0, 0.25, 0.62), TILE)
    for a in (0, math.pi / 2, math.pi):
        k.lathe([(0.3, 0), (0.3, 0.46), (0.18, 0.64), (0.02, 0.7)], (math.cos(a + math.pi) * 0.5, -0.62 - math.sin(a) * 0.42, 0), LINEN, 8)
    k.lathe([(0.45, 0), (0.45, 0.8)], (0, -0.55, 0), LINEN, 8, crease=20)
    k.lathe([(0.47, 0), (0.44, 0.18), (0.34, 0.4), (0.18, 0.56), (0.08, 0.6)], (0, -0.55, 0.8), TILE, 8, crease=20)
    k.lathe([(0.075, 0), (0.07, 0.16), (0.09, 0.17), (0.005, 0.32)], (0, -0.55, 1.4), LINEN, 8)
    k.ball(0.035, (0, -0.55, 1.75), GOLD, 1, metal=0.9)
    spire(k, 0.52, 0.86, 0.2, 1.28, TILE, LINEN)
    for i in range(3):
        arch(k, 0.12, 0.28, (-0.2 + i * 0.2, 1.003, 0))
    scaffold(k, 1.3, 1.2, 1.4)
    return k


def keep():
    k = Kit(building=True)
    k.sculpt([[((-0.4, 0, 0), 0.5), ((0.4, 0.05, 0), 0.5)]], "#8d7f68", 0.08, 240)
    with k.at(0, 0, 0.42):
        points = [(math.cos(a) * 0.72, math.sin(a) * 0.52) for a in [i * math.tau / 7 for i in range(7)]]
        for a, b in zip(points, points[1:] + points[:1]):
            rampart(k, a, b, 0.32, "#a39a88", 0.09)
            tower(k, a[0], a[1], 0.1, 0.44, "#a39a88", sides=9)
        tower(k, -0.1, 0, 0.24, 0.78, "#cfc1a0", sides=14)
        k.box((0.36, 0.3, 0.42), (0.28, 0, 0.21), "#a39a88")
    return k


def forbidden():
    k = Kit(building=True)
    for i in range(3):
        k.box((2.0 - i * 0.2, 1.4 - i * 0.16, 0.08), (0, -0.2, 0.04 + i * 0.08), MARBLE)
    hall(k, 0, -0.25, 1.3, 0.72, 0.34, RED, OCHRE, 9, 0.24)
    k.box((0.9, 0.36, 0.14), (0, -0.25, 0.78), RED)
    sweep(k, 1.18, 0.62, (0, -0.25, 0.83), OCHRE, 0.18)
    stairs(k, 0.4, 0.34, 0.24, (0, 0.46, 0), MARBLE)
    for side in (-1, 1):
        hall(k, side * 0.98, 0.5, 0.4, 0.5, 0.2, RED, OCHRE, 3)
    return k


MODELS = {"monastery": monastery, "duomo": duomo, "keep": keep, "forbidden": forbidden}
