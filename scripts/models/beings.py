import math

from kit import CLOTH, SWING, Kit

SKIN, IRON, BRONZE, GOLD = "#a87a55", "#77736c", "#8c6432", "#b58a45"
LEATHER, WOOD, DARK, LINEN = "#5a3a22", "#6b4a2c", "#2a211a", "#cbb893"
RED, GREEN, BLUE, OCHRE = "#7c2a20", "#3f5142", "#33475c", "#9a7434"


def person(tunic, helmet="bare", metal=IRON, shield=None, weapon=None, cloak=None, skin=SKIN, robe=False, shield_color=RED, trousers=LEATHER, stride=0.42):
    k = Kit()
    for side in (-1, 1):
        with k.move(SWING, (0, 0, 0.47), 0 if side > 0 else 0.5, stride * (0.45 if robe else 1)):
            k.tube([(side * 0.055, 0, 0.48), (side * 0.06, 0.015, 0.25), (side * 0.06, 0, 0.05)], [0.062, 0.048, 0.034], trousers, 6)
            k.box((0.06, 0.13, 0.05), (side * 0.06, 0.025, 0.025), DARK)
    if robe:
        k.lathe([(0.15, 0.08), (0.12, 0.35), (0.1, 0.56), (0.13, 0.72), (0.05, 0.82)], (0, 0, 0), tunic, 9)
    else:
        k.lathe([(0.135, 0.36), (0.1, 0.53), (0.13, 0.7), (0.115, 0.79), (0.045, 0.83)], (0, 0, 0), tunic, 9, metal=0.4 if tunic in (IRON, BRONZE) else 0)
    k.ball((0.07, 0.078, 0.09), (0, 0.005, 0.915), skin, 1)
    arm(k, -1, tunic, skin, shield is not None)
    arm(k, 1, tunic, skin, weapon is not None)
    headgear(k, helmet, metal)
    if cloak:
        with k.move(CLOTH, (0, -0.08, 0.8), 0, 0.05):
            k.sheet(lambda u, v: ((u - 0.5) * (0.2 + 0.12 * v), -0.1 - 0.12 * v, 0.8 - 0.55 * v), 3, 4, cloak)
    if shield:
        carry_shield(k, shield, shield_color)
    if weapon:
        carry_weapon(k, weapon)
    return k


def arm(k, side, sleeve, skin, forward):
    hand = (side * 0.15, 0.15, 0.56) if forward else (side * 0.16, 0.02, 0.46)
    with k.move(*((SWING, (0, 0, 0.77), 0.5 if side > 0 else 0, 0.0 if forward else 0.35))):
        k.tube([(side * 0.12, 0, 0.77), (side * 0.165, 0.01, 0.62), hand], [0.045, 0.038, 0.028], sleeve if not forward else skin, 6)


def headgear(k, kind, metal):
    if kind == "roman":
        k.ball((0.085, 0.092, 0.09), (0, 0, 0.945), metal, 1, metal=0.8, floor=-0.02)
        k.box((0.022, 0.17, 0.075), (0, -0.01, 1.055), RED, 0.9)
    elif kind == "greek":
        k.ball((0.085, 0.095, 0.1), (0, 0, 0.94), metal, 1, metal=0.8)
        k.prism([(-0.12, 0), (0.1, 0.02), (0.13, 0.09), (0.02, 0.13), (-0.14, 0.05)], 0.03, (0, 0, 1.0), RED, (0, 0, math.pi / 2))
    elif kind == "conical":
        k.cone(0.088, 0.008, 0.17, (0, 0, 0.94), metal, 8, metal=0.8)
    elif kind == "steppe":
        k.cone(0.095, 0.01, 0.15, (0, 0, 0.955), metal, 8, metal=0.4)
        k.lathe([(0.1, 0), (0.105, 0.03), (0.09, 0.05)], (0, 0, 0.935), LEATHER, 9)
    elif kind == "turban":
        k.ball((0.105, 0.105, 0.075), (0, 0, 0.99), LINEN, 1)
    elif kind == "bicorne":
        k.prism([(-0.15, 0), (0.15, 0), (0.06, 0.12), (-0.06, 0.12)], 0.08, (0, 0, 0.965), DARK)
    elif kind == "shako":
        k.cone(0.08, 0.09, 0.15, (0, 0, 0.965), DARK, 9)
        k.ball(0.022, (0, 0.03, 1.14), RED, 1)
    elif kind == "steel":
        k.lathe([(0.115, 0), (0.09, 0.02), (0.075, 0.07), (0.02, 0.1)], (0, 0, 0.95), metal, 10, metal=0.4)
    elif kind == "straw":
        k.cone(0.17, 0.01, 0.1, (0, 0, 0.965), LINEN, 10)
    elif kind == "feathers":
        for i in range(-2, 3):
            k.box((0.02, 0.012, 0.18), (i * 0.035, -0.02, 1.06 - abs(i) * 0.015), GREEN if i % 2 else RED, 0.5, (0, i * 0.3, 0))
    elif kind == "hood":
        k.ball((0.088, 0.095, 0.1), (0, -0.015, 0.935), metal, 1)
    elif kind == "kabuto":
        k.lathe([(0.14, -0.03), (0.092, 0.03), (0.07, 0.09), (0.01, 0.11)], (0, 0, 0.94), metal, 10, metal=0.6)
        k.prism([(-0.1, 0.12), (-0.03, 0), (0.03, 0), (0.1, 0.12), (0, 0.04)], 0.012, (0, 0.09, 0.99), GOLD, metal=0.8)


def carry_shield(k, kind, color):
    if kind == "scutum":
        k.sheet(lambda u, v: ((u - 0.5) * 0.24 - 0.13, 0.2 - (u - 0.5) ** 2 * 0.3, 0.3 + v * 0.42), 4, 1, color, 0.02)
        k.ball(0.032, (-0.13, 0.21, 0.51), GOLD, 1, metal=0.9)
    elif kind == "round":
        k.lathe([(0.16, 0), (0.12, 0.03), (0.02, 0.05)], (-0.13, 0.18, 0.55), color, 14, metal=0.35, rot=(-math.pi / 2, 0, 0))
    elif kind == "kite":
        k.prism([(-0.1, 0.2), (0, 0.24), (0.1, 0.2), (0.08, 0), (0, -0.2), (-0.08, 0)], 0.022, (-0.14, 0.18, 0.55), color)
    elif kind == "hide":
        k.lathe([(0.1, 0), (0.07, 0.02), (0.01, 0.03)], (-0.13, 0.18, 0.55), color, 10, rot=(-math.pi / 2, 0, 0))


def carry_weapon(k, kind):
    if kind in ("spear", "pike", "pilum"):
        low, high = {"spear": (0.05, 1.3), "pike": (0.02, 1.85), "pilum": (0.2, 1.22)}[kind]
        k.tube([(0.15, 0.15, low), (0.15, 0.15, high)], 0.011, WOOD, 5)
        k.cone(0.024, 0.002, 0.11, (0.15, 0.15, high), IRON, 4, metal=0.9)
    elif kind == "sword":
        k.box((0.022, 0.008, 0.4), (0.15, 0.24, 0.7), IRON, 0.7, (-0.45, 0, 0), 0.9)
    elif kind == "musket":
        k.tube([(0.13, 0.05, 0.42), (0.13, 0.13, 1.06)], [0.022, 0.012], WOOD, 5)
        k.tube([(0.13, 0.13, 1.06), (0.13, 0.16, 1.24)], 0.007, IRON, 4, 0.9)
    elif kind == "rifle":
        k.tube([(0.04, 0.12, 0.62), (0.1, 0.5, 0.68)], [0.024, 0.012], WOOD, 5)
    elif kind == "bow":
        k.tube([(0.15, 0.1, 0.36), (0.15, 0.24, 0.47), (0.15, 0.26, 0.6), (0.15, 0.24, 0.73), (0.15, 0.1, 0.84)], 0.011, WOOD, 5)
    elif kind == "staff":
        k.tube([(0.15, 0.15, 0.02), (0.15, 0.15, 0.98)], 0.013, WOOD, 5)
    elif kind == "bundle":
        k.ball((0.12, 0.1, 0.1), (0.05, -0.14, 0.78), OCHRE, 1)


def limb(k, points, radii, pivot, phase, color, hoof, stride):
    with k.move(SWING, pivot, phase, stride):
        k.sculpt([list(zip(points, radii))], color, 0.028, 90)
        foot = points[-1]
        k.cone(radii[-1] * 1.25, radii[-1], 0.05, (foot[0], foot[1] + 0.01, 0), hoof, 7)


def horse(coat="#5d3a22", mane=DARK, gait=0.55):
    k = Kit()
    k.sculpt(
        [
            [((0, -0.32, 0.86), 0.185), ((0, -0.05, 0.8), 0.195), ((0, 0.25, 0.84), 0.19)],
            [((0, 0.32, 0.92), 0.14), ((0, 0.5, 1.12), 0.098), ((0, 0.62, 1.28), 0.078)],
            [((0, 0.62, 1.29), 0.08), ((0, 0.72, 1.18), 0.064), ((0, 0.83, 1.06), 0.046)],
            [((-0.04, 0.6, 1.33), 0.02), ((-0.045, 0.6, 1.41), 0.012)],
            [((0.04, 0.6, 1.33), 0.02), ((0.045, 0.6, 1.41), 0.012)],
        ],
        coat, 0.03, 620,
    )
    k.sculpt([[((0, 0.28, 1.04), 0.03), ((0, 0.42, 1.2), 0.038), ((0, 0.56, 1.36), 0.028)]], mane, 0.022, 90)
    with k.move(SWING, (0, -0.48, 0.92), 0.25, 0.12):
        k.sculpt([[((0, -0.48, 0.93), 0.035), ((0, -0.6, 0.8), 0.05), ((0, -0.64, 0.45), 0.022)]], mane, 0.026, 80)
    for side, phase in ((-1, 0.0), (1, 0.5)):
        limb(k, [(side * 0.1, 0.27, 0.74), (side * 0.1, 0.29, 0.42), (side * 0.1, 0.27, 0.1)], [0.082, 0.045, 0.034], (0, 0.27, 0.78), phase, coat, mane, gait)
        limb(k, [(side * 0.1, -0.34, 0.76), (side * 0.11, -0.28, 0.54), (side * 0.11, -0.4, 0.36), (side * 0.11, -0.37, 0.1)], [0.12, 0.074, 0.045, 0.034], (0, -0.34, 0.8), phase + 0.55, coat, mane, gait)
    return k


def rider(coat="#5d3a22", saddle=RED, **look):
    k = horse(coat)
    k.sheet(lambda u, v: (math.sin((u - 0.5) * 3) * 0.205, -0.17 + v * 0.3, 0.8 + math.cos((u - 0.5) * 3) * 0.215), 6, 1, saddle, 0.02)
    body = person(stride=0.0, **look)
    k.stamp(body, 0, -0.04, 0.6, scale=0.92)
    return k


def elephant():
    k = Kit()
    grey = "#6a6057"
    k.sculpt(
        [
            [((0, -0.42, 1.1), 0.32), ((0, 0, 1.12), 0.37), ((0, 0.36, 1.12), 0.32)],
            [((0, 0.62, 1.3), 0.23), ((0, 0.72, 1.12), 0.17)],
            [((0, 0.82, 1.08), 0.105), ((0, 0.95, 0.8), 0.075), ((0, 0.95, 0.45), 0.052), ((0, 1.05, 0.28), 0.036)],
        ],
        grey, 0.045, 800,
    )
    for side in (-1, 1):
        k.ball((0.05, 0.18, 0.25), (side * 0.27, 0.52, 1.24), "#5b5148", 1, (0, side * 0.25, side * 0.4))
        k.tube([(side * 0.1, 0.8, 0.96), (side * 0.13, 1.0, 0.82), (side * 0.12, 1.14, 0.9)], [0.035, 0.026, 0.006], "#d8cba8", 6)
        for y, phase in ((0.34, 0.0), (-0.42, 0.55)):
            limb(k, [(side * 0.2, y, 0.95), (side * 0.2, y, 0.5), (side * 0.2, y, 0.1)], [0.16, 0.115, 0.115], (0, y, 1.0), phase + (0.5 if side > 0 else 0), grey, DARK, 0.3)
    k.box((0.62, 0.62, 0.05), (0, -0.03, 1.5), RED, 1.0)
    for x, y in ((-0.26, -0.28), (0.26, -0.28), (-0.26, 0.22), (0.26, 0.22)):
        k.box((0.04, 0.04, 0.3), (x, y, 1.66), WOOD)
    k.box((0.6, 0.58, 0.04), (0, -0.03, 1.66), WOOD)
    k.stamp(person(RED, "greek", BRONZE, weapon="spear", stride=0), -0.1, -0.1, 1.42, scale=0.72)
    k.stamp(person(LINEN, "conical", BRONZE, weapon="bow", stride=0), 0.12, 0.05, 1.42, scale=0.72)
    k.stamp(person(LINEN, "turban", stride=0), 0, 0.5, 1.2, scale=0.6)
    return k


def camel(load=RED):
    k = Kit()
    coat = "#a07c50"
    k.sculpt(
        [
            [((0, -0.34, 1.0), 0.19), ((0, 0, 1.0), 0.23), ((0, 0.3, 1.02), 0.19)],
            [((0, -0.03, 1.22), 0.13), ((0, -0.03, 1.36), 0.07)],
            [((0, 0.36, 1.0), 0.12), ((0, 0.62, 0.98), 0.085), ((0, 0.74, 1.3), 0.065), ((0, 0.76, 1.48), 0.066)],
            [((0, 0.78, 1.5), 0.072), ((0, 0.98, 1.44), 0.045)],
        ],
        coat, 0.034, 620,
    )
    for side in (-1, 1):
        for y, phase in ((0.28, 0.0), (-0.34, 0.1)):
            limb(k, [(side * 0.11, y, 0.92), (side * 0.11, y, 0.5), (side * 0.11, y, 0.08)], [0.085, 0.05, 0.036], (0, y, 0.95), phase + (0.5 if side > 0 else 0), coat, DARK, 0.42)
        k.ball((0.13, 0.27, 0.19), (side * 0.29, -0.03, 1.02), load, 2)
        k.box((0.02, 0.05, 0.4), (side * 0.24, -0.03, 1.14), LEATHER, 1, (0, side * 0.5, 0))
    return k


def ox(coat="#6f4a2d"):
    k = Kit()
    k.sculpt([[((0, -0.36, 0.72), 0.2), ((0, 0, 0.72), 0.235), ((0, 0.32, 0.78), 0.22)], [((0, 0.5, 0.82), 0.15), ((0, 0.68, 0.74), 0.085)]], coat, 0.036, 420)
    for side in (-1, 1):
        k.tube([(side * 0.08, 0.52, 0.94), (side * 0.22, 0.54, 0.98), (side * 0.25, 0.6, 1.1)], [0.026, 0.02, 0.005], LINEN, 5)
        for y, phase in ((0.28, 0.0), (-0.36, 0.55)):
            limb(k, [(side * 0.12, y, 0.6), (side * 0.12, y, 0.32), (side * 0.12, y, 0.08)], [0.09, 0.05, 0.04], (0, y, 0.62), phase + (0.5 if side > 0 else 0), coat, DARK, 0.3)
    return k
