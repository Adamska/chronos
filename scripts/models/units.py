import math

from beings import BLUE, BRONZE, DARK, GOLD, GREEN, IRON, LEATHER, LINEN, OCHRE, RED, WOOD, camel, elephant, horse, ox, person, rider
from kit import CLOTH, PROPELLER, SMOKE, WHEEL, Kit
from places import rampart

STEEL, OLIVE, BRICK = "#5c5d58", "#55563c", "#7e4a35"


def spread(rows, columns, gap):
    for row in range(rows):
        for column in range(columns):
            wobble = math.sin(row * 7.1 + column * 3.7)
            yield (column - (columns - 1) / 2) * gap[0] + wobble * 0.03, ((rows - 1) / 2 - row) * gap[1] + wobble * 0.05, (row * 0.37 + column * 0.21) % 1


def company(soldier, leader=None, rows=3, columns=4, gap=(0.42, 0.46), banner=None):
    k = Kit()
    for index, (x, y, phase) in enumerate(spread(rows, columns, gap)):
        k.stamp(leader if leader and index == columns // 2 else soldier, x, y, 0, phase=phase)
    if banner:
        flag(k, 0.05, (rows - 1) / 2 * gap[1] + 0.12, 0, banner)
    return k


def flag(k, x, y, z, color, height=1.7):
    k.tube([(x, y, z), (x, y, z + height)], 0.016, WOOD, 5)
    k.ball(0.04, (x, y, z + height), GOLD, 1, metal=0.9)
    with k.move(CLOTH, (x, y, z + height - 0.2), 0.3, 0.32):
        k.sheet(lambda u, v: (x + 0.02 + u * 0.02, y - u * 0.6, z + height - 0.08 - v * 0.38), 7, 3, color, 0.012)


def wheel(k, x, y, radius, color=WOOD, spokes=8, width=0.05):
    with k.move(WHEEL, (x, y, radius), 0, 1 / max(radius, 0.1) * 0.1):
        k.lathe([(radius, 0), (radius, width), (radius * 0.84, width), (radius * 0.84, 0)], (x - width / 2, y, radius), color, 16, rot=(0, math.pi / 2, 0))
        for i in range(spokes // 2):
            k.box((width * 0.5, 0.03, radius * 1.8), (x, y, radius), color, 1, (i * math.tau / spokes, 0, 0))
        k.ball(radius * 0.17, (x, y, radius), color, 1)


def legion():
    marching = person(RED, "roman", IRON, "scutum", "pilum")
    officer = person(IRON, "roman", BRONZE, "scutum", "sword", cloak=RED)
    k = company(marching, officer)
    k.tube([(0.24, 0.62, 0), (0.24, 0.62, 1.62)], 0.018, WOOD, 5)
    k.prism([(-0.17, 0.05), (-0.05, 0), (0, 0.03), (0.05, 0), (0.17, 0.05), (0.06, 0.08), (0, 0.16), (-0.06, 0.08)], 0.03, (0.24, 0.62, 1.6), GOLD, metal=0.95)
    k.box((0.2, 0.02, 0.2), (0.24, 0.63, 1.46), RED)
    return k


def cavalry(look, coat, count=3, saddle=RED, banner=None):
    k = Kit()
    for index, (x, y, phase) in enumerate([(-0.5, -0.35, 0.1), (0, 0.45, 0.5), (0.5, -0.3, 0.8)][:count]):
        k.stamp(rider(coat[index % len(coat)], saddle, **look), x, y, 0, phase=phase)
    if banner:
        flag(k, -0.3, 0.3, 0.6, banner, 1.6)
    return k


def convoy(beast, handler, count=3, step=1.75):
    k = Kit()
    for i in range(count):
        k.stamp(beast(i), math.sin(i * 2) * 0.12, (count - 1) / 2 * step - i * step, 0, phase=i * 0.31)
    k.stamp(handler, 0.42, (count - 1) / 2 * step + 0.75, 0, scale=0.95)
    return k


def wagon():
    k = Kit()
    k.stamp(ox(), -0.3, 1.15)
    k.stamp(ox("#8d6a48"), 0.3, 1.15, phase=0.4)
    k.box((0.05, 1.3, 0.05), (0, 0.9, 0.62), WOOD)
    k.box((0.72, 0.06, 0.07), (0, 1.32, 0.98), WOOD)
    k.box((0.84, 1.5, 0.24), (0, -0.45, 0.62), WOOD, 1.08)
    k.lathe([(0.43, 0), (0.45, 0.5), (0.45, 1.0), (0.43, 1.5)], (0, 0.3, 0.75), LINEN, 14, rot=(math.pi / 2, 0, 0))
    for x in (-0.5, 0.5):
        wheel(k, x, -0.95, 0.38)
        wheel(k, x, 0.05, 0.32)
    k.stamp(person("#5d4a36", "straw", weapon="staff"), 0.75, 0.75, phase=0.2)
    k.stamp(person("#74503c", "hood", "#74503c", weapon="bundle", robe=True), -0.78, -0.35, phase=0.6)
    return k


def walkers():
    k = Kit()
    looks = [
        dict(tunic="#6a4a34", weapon="staff", helmet="hood", metal="#54402e"),
        dict(tunic="#7d6a4a", robe=True, helmet="hood", metal="#7d6a4a", weapon="bundle"),
        dict(tunic="#4f5548", weapon="bundle"),
        dict(tunic="#7b3f2f", robe=True, helmet="hood", metal="#5f3126"),
        dict(tunic="#8b7a58", helmet="straw", weapon="staff"),
    ]
    places = [(0, 0.8, 1), (-0.4, 0.2, 0.95), (0.42, 0.1, 1), (-0.1, -0.45, 0.62), (0.3, -0.75, 0.97)]
    for index, (look, (x, y, size)) in enumerate(zip(looks, places)):
        k.stamp(person(**look), x, y, 0, scale=size, phase=index * 0.23)
    return k


def cannon():
    k = Kit()
    k.lathe([(0.02, -0.08), (0.06, -0.04), (0.14, 0), (0.13, 0.3), (0.115, 0.32), (0.09, 1.0), (0.115, 1.02), (0.11, 1.08), (0.06, 1.08), (0.055, 0.9)], (0, -0.35, 0.5), BRONZE, 14, 0.85, rot=(-math.pi / 2 + 0.12, 0, 0))
    for side in (-1, 1):
        k.prism([(-0.95, 0.05), (0.3, 0.42), (0.3, 0.56), (-0.05, 0.56), (-0.95, 0.16)], 0.05, (side * 0.13, 0, 0), WOOD, (0, 0, math.pi / 2))
        wheel(k, side * 0.3, 0.05, 0.42, spokes=12)
    k.stamp(person(BLUE, "shako", weapon="staff", trousers=LINEN, stride=0), 0.65, -0.2)
    k.stamp(person(BLUE, "shako", trousers=LINEN, stride=0), -0.65, -0.45)
    return k


def tank():
    k = Kit()
    for side in (-1, 1):
        k.prism([(-1.0, 0.32), (-0.78, 0.06), (0.75, 0.06), (1.05, 0.36), (0.85, 0.56), (-0.85, 0.56)], 0.26, (side * 0.46, 0, 0), DARK, (0, 0, math.pi / 2), 0.3)
        for i in range(6):
            with k.move(WHEEL, (side * 0.6, -0.7 + i * 0.28, 0.2), 0, 0.5):
                k.cone(0.13, 0.13, 0.05, (side * 0.6, -0.7 + i * 0.28, 0.175), OLIVE, 8, (0, math.pi / 2, 0))
    k.prism([(-0.95, 0.3), (0.72, 0.3), (0.98, 0.5), (0.55, 0.78), (-0.9, 0.74)], 0.8, (0, 0, 0), OLIVE, (0, 0, math.pi / 2), 0.25)
    k.lathe([(0.42, 0), (0.4, 0.16), (0.3, 0.3), (0.02, 0.33)], (0, -0.05, 0.76), OLIVE, 14, 0.25)
    k.tube([(0, 0.25, 0.92), (0, 1.35, 0.98)], [0.06, 0.042], OLIVE, 9, 0.3)
    k.cone(0.13, 0.12, 0.1, (0.12, -0.14, 1.06), OLIVE, 10, metal=0.2)
    return k


def aircraft():
    k = Kit()
    with k.at(0, 0, 1.5):
        k.lathe([(0.03, -1.2), (0.09, -0.8), (0.17, -0.1), (0.18, 0.5), (0.13, 0.85), (0.04, 0.95)], (0, 0, 0), OLIVE, 12, 0.3, rot=(-math.pi / 2, 0, 0))
        k.prism([(-1.55, 0.02), (0, -0.05), (1.55, 0.02), (1.55, 0.05), (0, 0.03), (-1.55, 0.05)], 0.42, (0, 0.2, 0), OLIVE, metal=0.3)
        k.box((0.95, 0.24, 0.035), (0, -1.05, 0.05), OLIVE, metal=0.3)
        k.prism([(-0.22, 0), (0.16, 0), (-0.05, 0.34), (-0.2, 0.34)], 0.035, (0, -1.05, 0.05), OLIVE, (0, 0, math.pi / 2), 0.3)
        k.ball((0.1, 0.24, 0.13), (0, 0.18, 0.15), "#6f7f80", 1, metal=0.7)
        with k.move(PROPELLER, (0, 0.98, 0), 0, 1):
            k.box((0.62, 0.02, 0.06), (0, 0.98, 0), WOOD)
            k.box((0.06, 0.02, 0.62), (0, 0.98, 0), WOOD)
    return k


def locomotive():
    k = Kit()
    k.box((0.5, 2.0, 0.12), (0, 0, 0.42), DARK, metal=0.3)
    k.lathe([(0.27, 0), (0.27, 1.35), (0.24, 1.42), (0.05, 1.45)], (0, -0.35, 0.74), "#2f3a34", 16, 0.5, rot=(-math.pi / 2, 0, 0))
    for y in (0, 0.45, 0.9):
        k.lathe([(0.285, 0), (0.285, 0.04)], (0, y - 0.1, 0.74), GOLD, 16, 0.9, rot=(-math.pi / 2, 0, 0))
    k.lathe([(0.075, 0), (0.07, 0.36), (0.14, 0.5), (0.13, 0.54)], (0, 0.82, 0.96), DARK, 12, 0.4)
    k.ball(0.13, (0, 0.3, 1.0), GOLD, 2, metal=0.9)
    k.box((0.6, 0.6, 0.7), (0, -0.68, 0.82), RED)
    k.box((0.74, 0.76, 0.06), (0, -0.68, 1.2), DARK)
    k.box((0.56, 0.7, 0.42), (0, -1.5, 0.68), RED)
    for y, radius in ((-0.62, 0.27), (-0.08, 0.27), (0.45, 0.2), (0.85, 0.2), (-1.3, 0.2), (-1.7, 0.2)):
        for side in (-1, 1):
            wheel(k, side * 0.3, y, radius, "#4a1f18", 8, 0.06)
    for i in range(5):
        with k.move(SMOKE, (0, 0.82, 1.5), i / 5, 0.9):
            k.ball(0.17, (0, 0.82, 1.5), "#a39a88", 1)
    return k


def siege():
    k = Kit()
    k.box((0.85, 0.85, 1.55), (0, 0, 0.98), WOOD, 0.8)
    for level in (0.45, 0.95, 1.45):
        k.box((0.92 - level * 0.09, 0.92 - level * 0.09, 0.05), (0, 0, level), LEATHER)
    k.box((0.55, 0.5, 0.05), (0, 0.55, 1.62), WOOD, 1, (0.35, 0, 0))
    for side in (-1, 1):
        wheel(k, side * 0.48, 0.32, 0.22, spokes=6)
        wheel(k, side * 0.48, -0.32, 0.22, spokes=6)
    k.stamp(person(LEATHER, "conical", IRON, "kite", "spear", stride=0), 0, 0, 1.75, scale=0.6)
    k.stamp(person(LEATHER, "conical", IRON, "kite", "sword"), 0.75, 0.3)
    k.stamp(person(LEATHER, "conical", IRON, weapon="bow"), -0.75, 0.1, phase=0.5)
    for a, b in (((-1.35, 1.2), (0, 1.02)), ((0, 1.02), (1.35, 1.2))):
        rampart(k, a, b, 1.1, "#8d7f68", 0.3)
    for x, y in ((-1.35, 1.2), (1.35, 1.2)):
        k.box((0.52, 0.52, 1.6), (x, y, 0.8), "#8d7f68", 0.92)
        k.box((0.58, 0.58, 0.12), (x, y, 1.62), "#8d7f68")
    return k


def chariot():
    k = Kit()
    k.stamp(horse("#5d3a22"), -0.27, 0.75)
    k.stamp(horse("#40281a"), 0.27, 0.75, phase=0.45)
    k.box((0.05, 1.3, 0.05), (0, 0.3, 0.7), WOOD)
    k.sheet(lambda u, v: (math.cos(math.pi * u) * 0.34, -0.72 + math.sin(math.pi * u) * 0.34, 0.45 + v * 0.45), 8, 1, OCHRE, 0.03)
    k.box((0.68, 0.5, 0.05), (0, -0.85, 0.45), WOOD)
    wheel(k, -0.45, -0.85, 0.38, OCHRE, 6)
    wheel(k, 0.45, -0.85, 0.38, OCHRE, 6)
    k.stamp(person(LINEN, "conical", BRONZE, weapon="bow", stride=0), 0.1, -0.8, 0.46, scale=0.9)
    return k


STEPPE = dict(tunic="#54483a", helmet="steppe", metal=IRON, weapon="bow", shield="hide", shield_color=LEATHER)
KNIGHT = dict(tunic=LINEN, helmet="conical", metal=IRON, weapon="spear", shield="kite", shield_color=RED)
LANCER = dict(tunic=BLUE, helmet="shako", weapon="sword", trousers=LINEN)
ARAB = dict(tunic=LINEN, helmet="turban", weapon="spear", shield="round", shield_color=BRONZE)

MODELS = {
    "legion": legion,
    "phalanx": lambda: company(person(LINEN, "greek", BRONZE, "round", "pike", shield_color=BRONZE), rows=4, gap=(0.38, 0.4)),
    "warband": lambda: company(person("#5c4a34", "conical", IRON, "round", "spear", shield_color=GREEN), person(IRON, "conical", IRON, "round", "sword", RED, shield_color=RED), gap=(0.46, 0.5), banner=OCHRE),
    "knights": lambda: cavalry(KNIGHT, ["#40281a", "#77695a", "#5d3a22"], banner=RED),
    "steppe": lambda: cavalry(STEPPE, ["#7a5a3a", "#40281a", "#5d3a22"], saddle=BLUE),
    "horsemen": lambda: cavalry(ARAB, ["#8a7762", "#40281a", "#5d3a22"], saddle=GREEN, banner=GREEN),
    "lancers": lambda: cavalry(LANCER, ["#40281a", "#5d3a22"], saddle=RED),
    "samurai": lambda: company(person("#5e2a22", "kabuto", DARK, weapon="pike", trousers="#33302a"), person("#26241f", "kabuto", DARK, weapon="sword", trousers="#33302a"), rows=3, columns=3, gap=(0.48, 0.5), banner=LINEN),
    "musketeers": lambda: company(person(BLUE, "bicorne", weapon="musket", trousers=LINEN), person(BLUE, "bicorne", weapon="sword", trousers=LINEN), banner=RED),
    "redcoats": lambda: company(person("#8a2b20", "shako", weapon="musket", trousers=LINEN), person("#8a2b20", "bicorne", weapon="sword", trousers=LINEN), banner=BLUE),
    "infantry": lambda: company(person(OLIVE, "steel", OLIVE, weapon="rifle", trousers=OLIVE), rows=3, columns=3, gap=(0.6, 0.62)),
    "eagles": lambda: company(person("#a08a5c", "feathers", weapon="spear", shield="round", shield_color=RED, trousers="#7b5236"), rows=3, columns=3, gap=(0.5, 0.52)),
    "porters": lambda: company(person("#77583a", skin="#5b3b28", weapon="bundle"), person(LINEN, "turban", weapon="staff", robe=True, skin="#6b4730"), rows=4, columns=2, gap=(0.5, 0.62)),
    "elephants": lambda: convoy(lambda i: elephant(), person(RED, "greek", BRONZE, "round", "spear"), 2, 2.4),
    "caravan": lambda: convoy(lambda i: camel([RED, OCHRE, BLUE][i]), person(LINEN, "turban", weapon="staff", robe=True)),
    "wagon": wagon,
    "walkers": walkers,
    "cannon": cannon,
    "tank": tank,
    "aircraft": aircraft,
    "locomotive": locomotive,
    "siege": siege,
    "chariot": chariot,
}
