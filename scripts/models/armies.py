import math

from beings import (
    BLUE,
    BRONZE,
    DARK,
    GOLD,
    GREEN,
    IRON,
    LEATHER,
    LINEN,
    OCHRE,
    RED,
    WOOD,
    person,
    rider,
)
from kit import SMOKE, Kit
from units import company, flag

BLACK, DEEP, BROWN = "#4a3527", "#5b3b28", "#6b4730"


def pikes(soldier, sergeant, banner):
    k = company(soldier, sergeant, rows=4, columns=4, gap=(0.34, 0.36))
    flag(k, 0, 0.2, 0, banner, 2.0)
    return k


def cataphracts():
    k = Kit()
    look = dict(tunic=IRON, helmet="conical", metal=IRON, weapon="lance", trousers=IRON)
    for x, y, phase in ((-0.42, 0, 0.1), (0.42, 0.1, 0.55)):
        with k.at(x, y):
            k.stamp(rider("#77695a", IRON, **look), phase=phase)
            k.sheet(lambda u, v: (math.sin((u - 0.5) * 3.4) * 0.23, -0.52 + v * 0.98, 0.72 + math.cos((u - 0.5) * 3.4) * 0.26), 7, 4, IRON, 0.02, 0.5)
    return k


def firing_line(tunic, helmet, trousers, banner, metal=IRON):
    k = Kit()
    man = person(tunic, helmet, metal, weapon="rifle", trousers=trousers, stride=0.05)
    for i in range(5):
        x = (i - 2) * 0.44
        k.stamp(man, x, 0.1 * math.sin(i * 3), 0, phase=i * 0.2)
        for puff in range(2):
            with k.move(SMOKE, (x + 0.1, 0.62, 0.7), puff / 2 + i * 0.17, 0.4):
                k.ball(0.07, (x + 0.1, 0.62, 0.7), "#b0a690", 1)
    k.stamp(person(tunic, helmet, metal, weapon="sword", trousers=trousers), 0.3, -0.5)
    flag(k, -0.4, -0.45, 0, banner)
    return k


def trench():
    k = Kit(building=True)
    for side in (-1, 1):
        k.prism([(-0.28, 0), (0.28, 0), (0.12, 0.26), (-0.1, 0.24)], 2.4, (side * 0.55, 0, 0), "#7d6a4a")
        for i in range(8):
            k.ball((0.1, 0.16, 0.07), (side * 0.5, -1.05 + i * 0.3, 0.29), "#a88f63", 1)
    poilu = person("#5f7687", "steel", "#5f7687", weapon="rifle", trousers="#5f7687", stride=0.05)
    for i in range(4):
        k.stamp(poilu, 0.12 * math.sin(i * 4), -0.9 + i * 0.58, 0, yaw=-math.pi / 2, phase=i * 0.3)
    for i in range(5):
        for lean in (-0.4, 0.4):
            k.tube([(1.0, -1 + i * 0.5 - lean * 0.3, 0), (1.0, -1 + i * 0.5 + lean * 0.3, 0.42)], 0.015, WOOD, 4)
    k.tube([(1.0 + 0.04 * math.sin(i), -1 + i * 0.2, 0.3 + 0.05 * math.cos(i * 2)) for i in range(11)], 0.008, DARK, 4)
    return k


def cavaliers():
    k = Kit()
    look = dict(tunic=LINEN, helmet="turban", weapon="lance", skin=BLACK, robe=True)
    for index, (x, y, phase) in enumerate(((-0.5, -0.35, 0.1), (0, 0.45, 0.5), (0.5, -0.3, 0.8))):
        k.stamp(rider(["#8a7762", "#40281a", "#6d4a2b"][index], [GREEN, OCHRE, BLUE][index], **look), x, y, 0, phase=phase)
    flag(k, 0.1, -0.5, 0, GREEN, 1.9)
    return k


MODELS = {
    "sarissas": lambda: company(person(LINEN, "phrygian", BRONZE, "round", "pike", shield_color=OCHRE), person(RED, "phrygian", GOLD, "round", "sword", RED, shield_color=GOLD), rows=4, columns=4, gap=(0.34, 0.36), banner=BLUE),
    "cataphracts": cataphracts,
    "archers": lambda: company(person("#9a7434", "conical", BRONZE, weapon="bow", robe=True), person(BLUE, "turban", weapon="bow", robe=True), rows=3, columns=4, gap=(0.46, 0.5), banner=RED),
    "tercio": lambda: pikes(person(OCHRE, "morion", IRON, weapon="pike", trousers=RED), person(DARK, "morion", IRON, weapon="halberd", trousers=RED), RED),
    "janissaries": lambda: company(person(RED, "janissary", weapon="musket", robe=True), person(GREEN, "janissary", weapon="sword", robe=True), rows=3, columns=4, gap=(0.44, 0.48), banner=GREEN),
    "jaguars": lambda: company(person(OCHRE, "jaguar", weapon="club", shield="round", shield_color=RED, trousers=OCHRE, skin="#7b5236"), person(LINEN, "eagle", weapon="club", shield="round", shield_color=GREEN, trousers=LINEN, skin="#7b5236"), rows=3, columns=3, gap=(0.5, 0.52)),
    "incas": lambda: company(person(RED, "inca", weapon="axe", shield="round", shield_color=OCHRE, skin="#7b5236", trousers="#7b5236"), person(GOLD, "inca", weapon="staff", skin="#7b5236"), rows=3, columns=4, gap=(0.46, 0.5), banner=OCHRE),
    "impi": lambda: company(person(LEATHER, "zulu", weapon="spear", shield="cowhide", shield_color=LINEN, skin=BLACK, trousers=BLACK), person(OCHRE, "zulu", weapon="spear", shield="cowhide", shield_color=RED, skin=BLACK, trousers=BLACK), rows=3, columns=4, gap=(0.5, 0.52)),
    "mandekalu": cavaliers,
    "grenadiers": lambda: firing_line(BLUE, "shako", LINEN, RED),
    "continentals": lambda: firing_line(BLUE, "tricorne", LINEN, LINEN),
    "rifles": lambda: firing_line(BLUE, "kepi", RED, RED),
    "poilus": trench,
    "partisans": lambda: company(person("#5c4a34", "straw", weapon="rifle", trousers=DARK), person(GREEN, "bare", weapon="rifle", trousers=DARK), rows=2, columns=3, gap=(0.56, 0.6), banner=RED),
    "spearmen": lambda: company(person(LINEN, "bare", BRONZE, "hide", "spear", shield_color=OCHRE, skin="#8d6a48"), person(LINEN, "conical", BRONZE, weapon="axe", skin="#8d6a48"), rows=3, columns=4, gap=(0.42, 0.46)),
    "crossbows": lambda: company(person("#8a2b20", "conical", IRON, weapon="halberd", trousers=DARK), person(IRON, "conical", GOLD, weapon="sword", cloak=RED), rows=3, columns=4, gap=(0.44, 0.48), banner=OCHRE),
}
