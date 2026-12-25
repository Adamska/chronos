from beings import BLUE, BRONZE, DARK, GOLD, IRON, LEATHER, LINEN, OCHRE, RED, WOOD, elephant, person, rider
from kit import CLOTH, Kit


def banner(k, x, y, color, tall=2.5, emblem=None):
    k.tube([(x, y, 0.5), (x, y, tall)], 0.022, WOOD, 6)
    k.ball(0.05, (x, y, tall), GOLD, 1, metal=0.8)
    with k.move(CLOTH, (x, y, tall - 0.1), 0, 0.28):
        k.sheet(lambda u, v: (x + 0.01, y - 0.02 - u * 0.75, tall - 0.12 - v * 0.46 - u * 0.05), 8, 3, color, 0.016)
        if emblem:
            k.sheet(lambda u, v: (x + 0.03, y - 0.24 - u * 0.26, tall - 0.24 - v * 0.24 - u * 0.02), 2, 2, emblem, 0.02)


def tails(k, x, y, color=DARK, tall=2.4):
    k.tube([(x, y, 0.5), (x, y, tall)], 0.02, WOOD, 6)
    k.lathe([(0.14, 0), (0.14, 0.03)], (x, y, tall - 0.1), OCHRE, 10)
    with k.move(CLOTH, (x, y, tall - 0.1), 0.2, 0.16):
        for i in range(5):
            k.tube([(x + (i - 2) * 0.05, y, tall - 0.1), (x + (i - 2) * 0.075, y - 0.05, tall - 0.4), (x + (i - 2) * 0.06, y - 0.03, tall - 0.68)], [0.03, 0.035, 0.01], color, 5)


def court(chief, guards, sign, spread=0.62, back=-0.75):
    k = Kit()
    k.stamp(chief, 0, 0.35, 0, scale=1.12)
    for i, guard in enumerate(guards):
        k.stamp(guard, (i % 2 * 2 - 1) * spread, back - (i // 2) * 0.6, 0, scale=0.9, phase=0.3 + i * 0.27)
    sign(k)
    return k


def macedon():
    guard = lambda: rider("#5d3a22", BLUE, tunic=LINEN, helmet="phrygian", metal=BRONZE, weapon="lance", cloak=OCHRE)
    chief = rider("#2f241c", OCHRE, tunic=BRONZE, helmet="phrygian", metal=GOLD, weapon="sword", cloak=RED)
    return court(chief, [guard(), guard()], lambda k: banner(k, 0.62, -0.75, RED, emblem=GOLD))


def khan():
    guard = lambda coat: rider(coat, LEATHER, tunic="#5a3a22", helmet="steppe", metal=IRON, weapon="bow")
    chief = rider("#cbb893", RED, tunic=BLUE, helmet="steppe", metal=GOLD, weapon="sword", cloak=LEATHER)
    return court(chief, [guard("#5d3a22"), guard("#6f4a2d")], lambda k: (tails(k, 0.62, -0.75), tails(k, -0.62, -0.75, LINEN, 2.2)))


def emperor():
    guard = lambda: person(BLUE, "shako", weapon="musket", trousers=LINEN)
    chief = rider("#cfc1a0", RED, tunic="#81766a", helmet="bicorne", cloak="#81766a", trousers=LINEN)
    return court(chief, [guard(), guard(), guard(), guard()], lambda k: banner(k, 0.95, -0.95, BLUE, 2.2, GOLD), 0.5, -0.62)


def punic():
    k = Kit()
    k.stamp(elephant(), 0, 0.4, 0, scale=1.05)
    guard = lambda: rider("#6f4a2d", LINEN, tunic=LINEN, helmet="bare", weapon="spear")
    for side in (-1, 1):
        k.stamp(guard(), side * 0.85, -0.65, 0, scale=0.85, phase=0.4 + side * 0.2)
    banner(k, 0.85, -0.6, OCHRE, 2.3, RED)
    return k


def crescent():
    guard = lambda: rider("#5d3a22", RED, tunic=LINEN, helmet="turban", weapon="lance", shield="round", shield_color=OCHRE)
    chief = rider("#2f241c", OCHRE, tunic=OCHRE, helmet="turban", weapon="sword", cloak=RED)
    return court(chief, [guard(), guard()], lambda k: banner(k, 0.62, -0.75, "#b48c48", emblem=RED))


MODELS = {"macedon": macedon, "khan": khan, "emperor": emperor, "punic": punic, "crescent": crescent}
