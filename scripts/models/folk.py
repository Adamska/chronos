import math

from beings import (
    BLUE,
    DARK,
    GREEN,
    IRON,
    LEATHER,
    LINEN,
    OCHRE,
    RED,
    WOOD,
    ox,
    person,
)
from kit import CLOTH, FLAME, SMOKE, SWING, Kit
from places import STONE


def farmers():
    k = Kit()
    for row in range(6):
        k.prism([(-0.09, 0), (0.09, 0), (0, 0.045)], 2.2, ((row - 2.5) * 0.3, 0, 0), "#6d4a2b")
        if row > 2:
            for i in range(9):
                with k.move(CLOTH, ((row - 2.5) * 0.3, -1 + i * 0.25, 0.04), i * 0.1, 0.5):
                    k.cone(0.05, 0.004, 0.2, ((row - 2.5) * 0.3, -1 + i * 0.25, 0.03), GREEN if i % 3 else OCHRE, 5)
    k.stamp(ox(), -0.45, 0.35)
    k.tube([(-0.45, 0.2, 0.55), (-0.45, -0.55, 0.12)], 0.022, WOOD, 5)
    k.prism([(0, 0), (0.18, 0.02), (0.02, 0.2)], 0.04, (-0.45, -0.5, 0.0), IRON, (0, 0, math.pi / 2), 0.4)
    k.stamp(person(LINEN, "straw", weapon="staff"), -0.45, -0.85, 0)
    k.stamp(person(OCHRE, "straw", weapon="hoe", strike=0.7, stride=0.05), 0.42, 0.5, 0, yaw=0.5)
    k.stamp(person(RED, "hood", "#74503c", weapon="basket", robe=True, stride=0.1), 0.6, -0.5, 0, yaw=2.4)
    return k


def monks():
    k = Kit()
    for i, (x, y) in enumerate(((0, 0.75), (-0.26, 0.3), (0.26, 0.2), (-0.2, -0.3), (0.24, -0.4))):
        k.stamp(person("#a3622c", "bare", weapon=("staff", "book", None)[i % 3], robe=True, cloak="#8b4a2f"), x, y, 0, phase=i * 0.21)
    return k


def friars():
    k = Kit()
    for i, (x, y) in enumerate(((0, 0.8), (-0.24, 0.3), (0.24, 0.24), (-0.22, -0.3), (0.22, -0.36))):
        k.stamp(person("#4a3b2c", "hood", "#4a3b2c", weapon="book" if i % 2 else "staff", robe=True), x, y, 0, phase=i * 0.21)
    k.tube([(0, 0.98, 0), (0, 0.98, 1.6)], 0.016, WOOD, 5)
    k.box((0.34, 0.03, 0.04), (0, 0.98, 1.42), WOOD)
    return k


def scribes():
    k = Kit()
    k.box((1.5, 0.5, 0.05), (0, 0.42, 0.42), WOOD)
    for x in (-0.68, 0.68):
        for y in (0.25, 0.6):
            k.box((0.06, 0.06, 0.42), (x, y, 0.21), WOOD)
    for i in range(3):
        x = (i - 1) * 0.46
        k.box((0.26, 0.2, 0.012), (x, 0.44, 0.455), "#efe6cd", rot=(0.1, 0, 0.1 * i))
        k.stamp(person([LINEN, BLUE, RED][i], "turban" if i != 1 else "bare", weapon="staff" if i > 5 else None, robe=True, strike=0.12, stride=0), x, 0.06, -0.06, scale=0.9)
    for i in range(4):
        k.lathe([(0.03, 0), (0.03, 0.24)], (-0.6 + i * 0.07, 0.52, 0.47), "#d8c79c", 8, rot=(0, 0.3 * (i % 2), 0))
    k.stamp(person(OCHRE, "turban", weapon="book", robe=True), 0.85, -0.45, yaw=1.0)
    return k


def miners():
    k = Kit(building=True)
    k.sculpt([[((-0.35, -0.3, 0.1), 0.55), ((0.1, -0.45, 0.45), 0.5), ((0.5, -0.4, 0.1), 0.46)], [((0.05, -0.55, 0.75), 0.32), ((0.05, -0.6, 0.9), 0.2)]], "#8d7f68", 0.07, 420)
    k.prism([(-0.2, 0), (0.2, 0), (0.16, 0.4), (-0.16, 0.4)], 0.06, (0, 0.12, 0), "#1c1713")
    for x in (-0.22, 0.22):
        k.box((0.06, 0.1, 0.46), (x, 0.14, 0.23), WOOD)
    k.box((0.56, 0.1, 0.07), (0, 0.14, 0.48), WOOD)
    k.stamp(person(LINEN, "bare", weapon="pick", strike=0.8, stride=0, skin="#7b5236"), -0.62, 0.42, 0, yaw=2.6)
    k.stamp(person(OCHRE, "bare", weapon="pick", strike=0.8, stride=0, skin="#7b5236"), 0.7, 0.36, 0, yaw=-2.4, phase=0.4)
    k.stamp(person(RED, "bare", weapon="bundle", skin="#7b5236"), 0.12, 0.72, 0)
    for i in range(7):
        k.ball((0.08, 0.07, 0.06), (-0.3 + 0.1 * i, 0.55 + 0.08 * math.sin(i * 3), 0.03), "#bd913c" if i % 3 == 0 else "#77736c", 1)
    return k


def artisans():
    k = Kit(building=True)
    k.box((1.6, 1.0, 0.04), (0, 0, 0.02), STONE)
    k.lathe([(0.3, 0), (0.26, 0.34), (0.16, 0.5), (0.12, 0.9)], (-0.5, -0.3, 0.04), "#7e4a35", 12)
    with k.move(FLAME, (-0.5, -0.04, 0.12), 0, 0.5):
        k.lathe([(0.02, 0), (0.1, 0.08), (0.01, 0.3)], (-0.5, -0.06, 0.12), "#d9822b", 7)
    for i in range(3):
        with k.move(SMOKE, (-0.5, -0.3, 0.95), i / 3, 0.8):
            k.ball(0.1, (-0.5, -0.3, 0.95), "#7d7467", 1)
    k.lathe([(0.12, 0), (0.1, 0.24), (0.14, 0.28)], (0.12, 0.05, 0.04), WOOD, 10)
    k.box((0.3, 0.12, 0.08), (0.12, 0.05, 0.36), IRON, metal=0.7)
    k.stamp(person(LEATHER, "bare", weapon="hammer", strike=0.9, stride=0), 0.1, -0.32, 0.02)
    k.stamp(person(OCHRE, "hood", "#74503c", weapon="basket", stride=0.05), 0.72, 0.1, 0.02, yaw=1.2)
    for i in range(4):
        k.lathe([(0.02, 0), (0.05, 0.06), (0.08, 0.16), (0.04, 0.24), (0.05, 0.28)], (0.45 + i * 0.12, 0.4, 0.04), "#9a5a35", 9)
    return k


def builders():
    k = Kit(building=True)
    for i in range(5):
        for j in range(3 - i // 2):
            k.box((0.3, 0.2, 0.14), (-0.55 + j * 0.31 + (i % 2) * 0.15, -0.3, 0.07 + i * 0.145), "#cfc2a4")
    for x in (-0.75, 0.35):
        k.tube([(x, -0.1, 0), (x, -0.1, 1.3)], 0.02, WOOD, 5)
    for z in (0.5, 1.0):
        k.box((1.2, 0.26, 0.03), (-0.2, -0.1, z), WOOD)
    k.tube([(0.7, 0, 0), (0.7, 0, 1.6)], 0.035, WOOD, 6)
    k.tube([(0.7, 0, 1.5), (0.05, 0, 1.75)], 0.028, WOOD, 6)
    k.tube([(0.05, 0, 1.75), (0.05, 0, 1.1)], 0.008, DARK, 4)
    with k.move(SWING, (0.05, 0, 1.75), 0, 0.08):
        k.box((0.28, 0.2, 0.16), (0.05, 0, 1.02), "#cfc2a4")
    k.stamp(person(LINEN, "straw", weapon="hammer", strike=0.7, stride=0), -0.5, -0.1, 1.0, scale=0.6)
    k.stamp(person(RED, "bare", weapon="staff", stride=0.1), 0.62, 0.45, 0, yaw=0.4)
    k.stamp(person(OCHRE, "straw", weapon="bundle"), -0.3, 0.5, 0, yaw=1.3)
    return k


def assembly():
    k = Kit(building=True)
    k.box((0.5, 0.5, 0.22), (0, -0.55, 0.11), STONE, 0.95)
    k.stamp(person(RED, "bare", weapon="staff", robe=True, strike=0.35, stride=0), 0, -0.55, 0.22)
    tones = [LINEN, OCHRE, BLUE, GREEN, "#74503c", RED]
    for i in range(13):
        row = 0 if i < 6 else 1
        a = math.pi * (0.16 + 0.68 * ((i - 6 * row) / (5 + row)))
        r = 0.62 + row * 0.36
        k.stamp(person(tones[i % 6], ("bare", "hood", "straw")[i % 3], "#5d4a36", robe=i % 2 == 0, stride=0.03), math.cos(a) * r, -0.45 + math.sin(a) * r, 0, yaw=a + math.pi / 2, phase=i * 0.17)
    return k


MODELS = {"farmers": farmers, "monks": monks, "friars": friars, "scribes": scribes, "miners": miners, "artisans": artisans, "builders": builders, "assembly": assembly}
