import math

from beings import BRONZE, DARK, GOLD, LINEN, OCHRE, RED, WOOD, person
from kit import CLOTH, OAR, SMOKE, Kit

TAR, HULL, PALE = "#38281b", "#6d4a2b", "#8a6a43"


def hull(k, length, beam, height, color=HULL, bow=0.5, stern=0.5, sheer=0.35, deck=0.7, trim=OCHRE, band=None):
    stations = 18

    def section(t, side, level):
        s = t * 2 - 1
        taper = (1 - abs(s) ** (2.4 if s > 0 else 3.2)) ** 0.7
        rise = sheer * (max(0, s) ** 2.5 * bow + max(0, -s) ** 2.5 * stern) * 2
        spread = beam / 2 * taper * (0.35 + 0.65 * math.sin(level * math.pi / 2) ** 0.7)
        return (side * spread, s * length / 2 * (0.9 + 0.1 * level), level * height + rise * (0.35 + 0.65 * level))

    for side in (-1, 1):
        k.sheet(lambda u, v, side=side: section(u, side, v), stations, 5, color, 0.02)
        k.tube([section(i / stations, side, 1.0) for i in range(stations + 1)], 0.022, trim, 5)
        if band:
            k.tube([tuple(c * 1.012 if a == 0 else c for a, c in enumerate(section(i / stations, side, 0.72))) for i in range(1, stations)], 0.03, band, 5)
    k.sheet(lambda u, v: ((v - 0.5) * 2 * abs(section(0.04 + u * 0.92, 1, deck)[0]), section(0.04 + u * 0.92, 1, deck)[1], section(0.04 + u * 0.92, 1, deck)[2]), stations, 2, PALE, 0.01)
    return section


def mast(k, y, foot, top, x=0, lean=0.0):
    k.tube([(x, y, foot), (x, y + lean, top)], [0.032, 0.018], WOOD, 6)


def square(k, y, z, width, height, color, belly=0.2, taper=0.86, emblem=None):
    k.tube([(-width / 2 * 1.08, y, z + height), (width / 2 * 1.08, y, z + height)], 0.017, WOOD, 5)
    with k.move(CLOTH, (0, y, z + height), 0.1, 0.1):
        k.sheet(lambda u, v: ((u - 0.5) * width * (1 + (taper - 1) * (1 - v)), y + belly * math.sin(math.pi * (0.12 + v * 0.8)) * (0.65 + 0.35 * math.sin(math.pi * u)), z + v * height), 8, 6, color, 0.014)
        if emblem:
            k.sheet(lambda u, v: ((u - 0.5) * width * 0.14, y + belly + 0.03, z + height * (0.12 + v * 0.7)), 1, 4, emblem, 0.012)
            k.sheet(lambda u, v: ((u - 0.5) * width * 0.6, y + belly + 0.03, z + height * (0.42 + v * 0.13)), 4, 1, emblem, 0.012)


def lateen(k, y, z, length, height, color, side=0.03, lean=0.35):
    tip, heel = (side, y - length * 0.55, z + height), (side, y + length * 0.5, z)
    k.tube([heel, tip], 0.017, WOOD, 5)
    with k.move(CLOTH, tip, 0.2, 0.1):
        def surface(u, v):
            a = [heel[i] + (tip[i] - heel[i]) * u for i in range(3)]
            low = (side, y - length * 0.5, z + 0.03)
            point = [a[i] + (low[i] - a[i]) * v for i in range(3)]
            return (point[0] + math.sin(math.pi * v) * math.sin(math.pi * u) * lean * 0.6, point[1], point[2])

        k.sheet(surface, 8, 6, color, 0.012)


def oars(k, count, length, reach, z):
    for i in range(count):
        y = (i / (count - 1) - 0.5) * length
        for side in (-1, 1):
            with k.move(OAR, (side * reach * 0.6, y, z), i * 0.015, 0.34):
                k.tube([(side * reach * 0.55, y, z), (side * reach * 1.75, y - 0.02, 0.02)], 0.01, PALE, 4)
                k.box((0.13, 0.045, 0.012), (side * reach * 1.72, y - 0.02, 0.035), PALE, 1, (0, side * 0.3, 0))


def galley():
    k = Kit()
    hull(k, 3.1, 0.52, 0.3, HULL, bow=0.35, stern=1.25, band=RED)
    k.cone(0.07, 0.01, 0.36, (0, 1.55, -0.02), BRONZE, 7, (-math.pi / 2, 0, 0), 0.9)
    k.tube([(0, -1.45, 0.62), (0, -1.6, 0.85), (0, -1.45, 1.05), (0, -1.28, 1.02)], [0.05, 0.045, 0.035, 0.015], OCHRE, 6)
    for side in (-1, 1):
        k.ball((0.012, 0.055, 0.035), (side * 0.13, 1.28, 0.32), LINEN, 1)
    oars(k, 13, 2.0, 0.3, 0.26)
    mast(k, 0.1, 0.2, 1.5)
    square(k, 0.12, 0.55, 1.25, 0.82, LINEN, 0.24, emblem=None)
    k.box((0.3, 0.32, 0.2), (0, -1.05, 0.42), RED)
    return k


def longship():
    k = Kit()
    hull(k, 3.0, 0.62, 0.26, TAR, bow=1.15, stern=1.0, sheer=0.45)
    for end in (-1, 1):
        k.tube([(0, end * 1.45, 0.55), (0, end * 1.6, 0.85), (0, end * 1.52, 1.08), (0, end * 1.66, 1.16)], [0.05, 0.042, 0.036, 0.02], TAR, 6)
    for i in range(9):
        for side in (-1, 1):
            k.lathe([(0.1, 0), (0.07, 0.02), (0.02, 0.04)], (side * 0.3, -0.95 + i * 0.235, 0.33), [RED, OCHRE, DARK][i % 3], 10, rot=(0, side * math.pi / 2, 0))
    oars(k, 9, 1.8, 0.33, 0.24)
    mast(k, 0.05, 0.15, 1.55)
    k.tube([(-0.72, 0.07, 1.42), (0.72, 0.07, 1.42)], 0.017, WOOD, 5)
    with k.move(CLOTH, (0, 0.07, 1.42), 0.1, 0.1):
        for i in range(6):
            k.sheet(lambda u, v, i=i: (-0.66 + (i + u) * 0.22, 0.09 + 0.24 * math.sin(math.pi * (0.1 + v * 0.8)), 0.52 + v * 0.9), 2, 6, RED if i % 2 else LINEN, 0.014)
    return k


def carrack():
    k = Kit()
    hull(k, 2.6, 0.92, 0.55, HULL, bow=0.55, stern=0.85, band=OCHRE)
    k.box((0.66, 0.6, 0.34), (0, -0.98, 0.9), HULL, 1.08)
    k.box((0.7, 0.05, 0.08), (0, -0.7, 1.1), OCHRE)
    k.box((0.5, 0.4, 0.22), (0, 1.0, 0.86), HULL, 1.08)
    k.tube([(0, 1.15, 0.82), (0, 1.85, 1.2)], [0.03, 0.015], WOOD, 6)
    mast(k, 0.72, 0.4, 2.0)
    mast(k, 0.02, 0.4, 2.45)
    mast(k, -0.85, 0.9, 1.85)
    square(k, 0.76, 0.95, 0.95, 0.62, LINEN, 0.2)
    square(k, 0.06, 0.85, 1.35, 0.86, LINEN, 0.27, emblem=RED)
    square(k, 0.06, 1.82, 0.85, 0.42, LINEN, 0.16)
    lateen(k, -0.85, 1.0, 1.0, 0.75, LINEN)
    with k.move(CLOTH, (0, 0, 2.45), 0.4, 0.3):
        k.sheet(lambda u, v: (0.02, -u * 0.55, 2.42 - v * 0.14 * (1 - u * 0.7)), 6, 1, RED, 0.012)
    return k


def frigate():
    k = Kit()
    hull(k, 3.1, 0.88, 0.58, TAR, bow=0.4, stern=0.6, band=OCHRE)
    k.box((0.62, 0.5, 0.26), (0, -1.28, 0.82), TAR, 1.05)
    for i in range(9):
        for side in (-1, 1):
            k.box((0.07, 0.09, 0.08), (side * 0.41, -0.95 + i * 0.235, 0.42), DARK)
            k.tube([(side * 0.38, -0.95 + i * 0.235, 0.42), (side * 0.53, -0.95 + i * 0.235, 0.42)], 0.018, DARK, 5, 0.6)
    k.tube([(0, 1.35, 0.7), (0, 2.1, 1.05)], [0.03, 0.013], WOOD, 6)
    for y, tall in ((0.95, 2.35), (0.0, 2.65), (-0.95, 2.15)):
        mast(k, y, 0.4, tall)
        base = 0.82
        span = tall - base - 0.12
        for low, part, width in ((0, 0.42, 1.12), (0.44, 0.31, 0.88), (0.77, 0.21, 0.62)):
            square(k, y + 0.04, base + span * low, width, span * part, LINEN, 0.17)
    k.sheet(lambda u, v: (0.02, 0.98 + (1 - v) * (0.2 + u * 0.85), 1.05 + v * 1.0 - (1 - v) * u * 0.05), 4, 5, LINEN, 0.012)
    with k.move(CLOTH, (0, -1.5, 1.3), 0.4, 0.28):
        k.sheet(lambda u, v: (0.02, -1.5 - u * 0.5, 1.35 - v * 0.3), 6, 2, RED, 0.012)
    return k


def dhow():
    k = Kit()
    hull(k, 2.5, 0.72, 0.42, HULL, bow=1.0, stern=0.55)
    k.box((0.5, 0.42, 0.18), (0, -0.92, 0.62), HULL, 1.06)
    mast(k, 0.25, 0.3, 1.55, lean=0.16)
    lateen(k, 0.2, 0.55, 2.1, 1.55, LINEN, lean=0.6)
    mast(k, -0.72, 0.5, 1.2, lean=0.1)
    lateen(k, -0.75, 0.72, 1.05, 0.82, LINEN, lean=0.4)
    return k


def junk():
    k = Kit()
    hull(k, 2.9, 0.95, 0.5, "#5b3622", bow=0.75, stern=1.15, sheer=0.4, band=RED)
    k.box((0.72, 0.55, 0.32), (0, -1.12, 0.92), "#5b3622", 1.05)
    k.prism([(-0.48, 0), (0.48, 0), (0.3, 0.16), (-0.3, 0.16)], 0.66, (0, -1.12, 1.08), RED)
    for y, tall, width in ((1.0, 1.75, 0.8), (0.12, 2.3, 1.15), (-0.72, 1.85, 0.8)):
        mast(k, y, 0.35, tall)
        low = 0.72 if y < 0.5 else 0.8
        rise = tall - low - 0.06
        with k.move(CLOTH, (0, y, tall), 0.15, 0.07):
            k.sheet(lambda u, v: ((u - 0.35) * width * (1 - 0.22 * v), y + 0.06 + 0.09 * math.sin(math.pi * u), low + v * rise * (1 - 0.12 * u)), 6, 6, "#9c6a3e", 0.014)
        for step in range(6):
            v = step / 5
            k.tube([(-0.36 * width * (1 - 0.22 * v), y + 0.09, low + v * rise), (0.66 * width * (1 - 0.22 * v), y + 0.09, low + v * rise * 0.88)], 0.013, DARK, 4)
    return k


def canoe():
    k = Kit()
    hull(k, 2.6, 0.26, 0.2, HULL, bow=0.95, stern=0.95, sheer=0.3)
    k.lathe([(0.02, -0.75), (0.06, -0.5), (0.065, 0.5), (0.02, 0.75)], (0.75, 0, 0.07), WOOD, 8, rot=(math.pi / 2, 0, 0))
    for y in (-0.42, 0.42):
        k.tube([(-0.12, y, 0.3), (0.45, y, 0.34), (0.75, y, 0.1)], 0.018, WOOD, 5)
    k.box((0.42, 0.75, 0.03), (0.2, 0, 0.33), OCHRE)
    mast(k, 0.3, 0.2, 1.5, lean=0.12)
    with k.move(CLOTH, (0, 0.4, 1.45), 0.2, 0.08):
        k.sheet(lambda u, v: (0.1 * math.sin(math.pi * u), 0.42 - u * (0.2 + v * 0.95), 0.42 + v * 1.05 - u * 0.12 * v), 6, 6, "#b08a52", 0.014)
    for y in (0.75, -0.2, -0.75):
        k.stamp(person("#7a5536", skin="#7a5136", weapon="staff", stride=0), 0, y, 0.12, scale=0.5)
    return k


def steamer(war=False):
    k = Kit()
    color = "#5d605c" if war else "#2b2a27"
    hull(k, 3.6, 0.72, 0.46, color, bow=0.35, stern=0.2, sheer=0.25, trim=color if war else GOLD, band=None if war else RED)
    if war:
        for y, z in ((1.05, 0.56), (0.62, 0.7), (-1.15, 0.56)):
            facing = 1 if y > 0 else -1
            k.lathe([(0.2, 0), (0.2, 0.12), (0.15, 0.17)], (0, y, z - 0.08), color, 10, 0.3)
            for side in (-0.07, 0.07):
                k.tube([(side, y, z + 0.02), (side, y + facing * 0.52, z + 0.08)], 0.025, color, 6, 0.4)
        k.box((0.42, 0.95, 0.24), (0, -0.2, 0.62), color, 0.92, metal=0.2)
        k.box((0.3, 0.3, 0.6), (0, 0.18, 0.95), color, 0.7, metal=0.2)
        k.tube([(0, 0.15, 1.2), (0, 0.15, 1.75)], 0.018, color, 5)
        stacks = (-0.18, -0.52)
    else:
        k.box((0.46, 1.9, 0.18), (0, -0.05, 0.6), LINEN)
        k.box((0.38, 1.5, 0.14), (0, -0.05, 0.75), LINEN)
        k.box((0.5, 0.2, 0.12), (0, 0.75, 0.86), WOOD)
        for y in (1.25, -1.35):
            mast(k, y, 0.4, 1.7)
        stacks = (0.35, -0.1, -0.55)
    for index, y in enumerate(stacks):
        k.lathe([(0.1, 0), (0.095, 0.62), (0.1, 0.64)], (0, y, 0.72), color if war else RED, 12, 0.2)
        k.lathe([(0.102, 0), (0.102, 0.12)], (0, y, 1.24), DARK, 12)
        for i in range(3):
            with k.move(SMOKE, (0, y, 1.4), i / 3 + index * 0.17, 1.0):
                k.ball(0.15, (0, y, 1.4), "#8f8778", 1)
    return k


MODELS = {
    "galley": galley,
    "longship": longship,
    "carrack": carrack,
    "frigate": frigate,
    "dhow": dhow,
    "junk": junk,
    "canoe": canoe,
    "steamer": steamer,
    "warship": lambda: steamer(True),
}
