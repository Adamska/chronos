import math

from beings import (
    BLUE,
    BRONZE,
    GOLD,
    IRON,
    LEATHER,
    LINEN,
    OCHRE,
    RED,
    WOOD,
    person,
    rider,
)
from flames import blaze
from kit import (
    ADVANCE,
    ARRIVES,
    BREACH,
    CLOTH,
    FALLS,
    FLEES,
    LEAVES,
    SMOKE,
    STRIKE,
    VICTOR,
    Kit,
)
from places import TILE, house, rampart, tower


def plume(k, x, y, z, size, count=5, color="#5f574c", seed=0.0):
    for i in range(count):
        with k.move(SMOKE, (x, y, z), i / count + seed, 1.0):
            k.ball(size, (x, y, z), color, 1)


def standard(k, x, y, color, role):
    with k.act(role, 0.9):
        k.tube([(x, y, 0), (x, y, 1.75)], 0.022, WOOD, 6)
        with k.move(CLOTH, (x, y, 1.6), 0, 0.3):
            k.sheet(lambda u, v: (x + 0.02 + u * 0.62, y, 1.72 - v * 0.4 - u * 0.05), 8, 3, color, 0.014)


def melee(ours, theirs, colors, mounts=None):
    k = Kit(building=False)
    for row in range(2):
        for i in range(4):
            x = (i - 1.5) * 0.42 + 0.12 * row
            seed = (i * 0.37 + row * 0.53) % 1
            with k.act(VICTOR, seed):
                k.stamp(ours[(i + row) % len(ours)], x, -0.34 - row * 0.5, 0, yaw=0.12 * (i - 1.5), phase=seed)
            with k.act(FALLS if (i + row) % 3 else FLEES, (seed + 0.2) % 1):
                k.stamp(theirs[(i + row) % len(theirs)], x + 0.06, 0.34 + row * 0.5, 0, yaw=math.pi + 0.1 * (i - 1.5), phase=seed + 0.4)
    if mounts:
        with k.act(VICTOR, 0.5):
            k.stamp(mounts[0], -1.05, -0.5, 0, yaw=-0.25, scale=0.92)
        with k.act(FLEES, 0.7):
            k.stamp(mounts[1], 1.08, 0.5, 0, yaw=math.pi - 0.2, scale=0.92, phase=0.4)
    standard(k, -0.2, -1.12, colors[0], VICTOR)
    standard(k, 0.3, 1.12, colors[1], FALLS)
    return k


def fighter(tunic, helmet, metal, shield, weapon, color, **more):
    return person(tunic, helmet, metal, shield, weapon, shield_color=color, stride=0.3, strike=0.6 if weapon != "musket" else 0.0, **more)


def battle():
    return melee(
        [fighter(RED, "conical", IRON, "kite", "sword", RED), fighter("#5c4a34", "conical", IRON, "kite", "spear", OCHRE)],
        [fighter(BLUE, "conical", BRONZE, "round", "sword", BLUE), fighter(LINEN, "conical", BRONZE, "round", "axe", BRONZE)],
        (RED, BLUE),
        [rider("#40281a", RED, tunic=LINEN, helmet="great", metal=IRON, weapon="lance", shield="kite", shield_color=RED), rider("#77695a", BLUE, tunic=BLUE, helmet="conical", metal=BRONZE, weapon="sword")],
    )


def bronzebattle():
    return melee(
        [fighter(LINEN, "greek", BRONZE, "round", "spear", RED), fighter(RED, "greek", BRONZE, "round", "sword", BRONZE)],
        [fighter(OCHRE, "turban", IRON, "hide", "spear", OCHRE), fighter(BLUE, "turban", IRON, "hide", "axe", LEATHER)],
        (RED, OCHRE),
        [rider("#5d3a22", RED, tunic=RED, helmet="phrygian", metal=GOLD, weapon="lance"), rider("#8a7762", OCHRE, tunic=BLUE, helmet="turban", weapon="bow")],
    )


def powder():
    k = melee(
        [fighter(BLUE, "bicorne", IRON, None, "musket", BLUE, trousers=LINEN), fighter(BLUE, "shako", IRON, None, "musket", BLUE, trousers=LINEN)],
        [fighter("#8a2b20", "shako", IRON, None, "musket", RED, trousers=LINEN), fighter(LINEN, "bicorne", IRON, None, "musket", LINEN, trousers=LINEN)],
        (BLUE, LINEN),
        [rider("#40281a", RED, tunic=BLUE, helmet="bicorne", weapon="sword", trousers=LINEN), rider("#77695a", BLUE, tunic=LINEN, helmet="shako", weapon="sword", trousers=LINEN)],
    )
    for i in range(6):
        x, y = (i - 2.5) * 0.36, -0.1 + 0.24 * (i % 2)
        for puff in range(2):
            with k.move(SMOKE, (x, y, 0.72), puff / 2 + i * 0.29, 0.5):
                k.ball(0.085, (x, y, 0.72), "#b0a690", 1)
    return k


def storm(guns=False):
    k = Kit(building=True)
    stone = "#a39a88"
    for a, b, role, seed in (((-1.5, 0.9), (-0.5, 0.75), 0, 0), ((-0.5, 0.75), (0.45, 0.75), BREACH, 0.1), ((0.45, 0.75), (1.5, 0.9), 0, 0)):
        with k.act(role, seed):
            rampart(k, a, b, 0.72, stone, 0.2)
    for x, y in ((-1.5, 0.9), (-0.52, 0.75), (0.47, 0.75), (1.5, 0.9)):
        tower(k, x, y, 0.2, 0.98, stone, sides=10)
    for x, color, role in ((-0.52, BLUE, LEAVES), (0.47, BLUE, LEAVES), (-0.52, RED, ARRIVES), (0.47, RED, ARRIVES)):
        with k.act(role, 0.2 if x > 0 else 0):
            k.tube([(x, 0.75, 1.05), (x, 0.75, 1.75)], 0.014, WOOD, 5)
            with k.move(CLOTH, (x, 0.75, 1.65), 0, 0.3):
                k.sheet(lambda u, v, x=x: (x + u * 0.44, 0.75, 1.73 - v * 0.28), 6, 2, color, 0.012)
    for i in range(3):
        house(k, -0.8 + i * 0.75, 1.32, 0.34, 0.3, 0.3, "#cfc1a0")
    man = fighter(LEATHER, "conical" if not guns else "morion", IRON, None if guns else "kite", "sword", RED)
    for i in range(6):
        with k.act(ADVANCE, i / 6):
            k.stamp(man, (i % 3 - 1) * 0.3, 0.12 - (i // 3) * 0.3, 0, scale=0.5, phase=i * 0.2)
    if guns:
        for x in (-0.85, 0.85):
            k.stamp(gun(), x, -0.5, 0, scale=0.62)
            for puff in range(3):
                with k.move(SMOKE, (x, 0.0, 0.4), puff / 3 + (x > 0) * 0.17, 0.8):
                    k.ball(0.11, (x, 0.0, 0.4), "#b0a690", 1)
        return k
    with k.act(ADVANCE, 0.0):
        k.box((0.5, 0.46, 0.95), (-0.95, 0.1, 0.6), WOOD, 0.84)
        for z in (0.35, 0.7, 1.05):
            k.box((0.54 - z * 0.08, 0.5 - z * 0.08, 0.03), (-0.95, 0.1, z), LEATHER)
        for x in (-1.2, -0.7):
            for y in (-0.1, 0.3):
                k.cone(0.12, 0.12, 0.05, (x, y, 0.1), WOOD, 10, (0, math.pi / 2, 0))
    k.box((0.5, 0.7, 0.08), (0.95, -0.35, 0.16), WOOD)
    for x in (0.75, 1.15):
        k.tube([(x, -0.35, 0.16), (x, -0.35, 0.66)], 0.03, WOOD, 5)
    with k.move(STRIKE, (0.95, -0.35, 0.62), 0, 1.0):
        k.tube([(0.95, -0.75, 0.3), (0.95, 0.2, 0.95)], 0.03, WOOD, 5)
        k.ball(0.1, (0.95, 0.22, 0.98), "#81766a", 1)
        k.box((0.24, 0.2, 0.2), (0.95, -0.8, 0.26), LEATHER)
    return k


def gun():
    from units import cannon

    return cannon()


def torn(k, length, height, at, color, yaw=0.0, seed=0.0, thickness=0.05):
    steps = 6
    top = [(length * (i / steps - 0.5), height * (0.55 + 0.45 * math.sin(i * 2.3 + seed * 5) * math.cos(i * 1.1 + seed))) for i in range(steps, -1, -1)]
    k.prism([(-length / 2, 0), (length / 2, 0), *top], thickness, at, color, rot=(0, 0, yaw))


def shell(k, x, y, width, depth, height, yaw, seed):
    soot, clay = "#7d6a50", "#94805f"
    with k.at(x, y, 0, yaw=yaw):
        k.box((width * 0.94, depth * 0.94, 0.02), (0, 0, 0.012), "#2b221a")
        torn(k, width, height, (0, -depth / 2, 0), clay, 0, seed)
        torn(k, width, height * 0.8, (0, depth / 2, 0), soot, 0, seed + 1.7)
        torn(k, depth, height * 0.9, (-width / 2, 0, 0), clay, math.pi / 2, seed + 0.6)
        torn(k, depth, height * 0.6, (width / 2, 0, 0), soot, math.pi / 2, seed + 2.9)
        for i in range(3):
            lean = -0.3 + i * 0.28
            k.tube([(lean * width, -depth * 0.42, 0.03), (lean * width + 0.05, depth * 0.4, height * (0.85 - i * 0.2))], 0.014, "#241a12", 5)


def burning():
    k = Kit(building=True)
    plots = ((-0.02, 0.05, 0.5, 0.62, 0.5), (-0.68, 0.32, 0.36, 0.5, 0.36), (0.62, 0.36, 0.4, 0.44, 0.4), (-0.52, -0.46, 0.42, 0.36, 0.34), (0.5, -0.4, 0.36, 0.5, 0.42), (0.02, 0.78, 0.44, 0.32, 0.3))
    for i, (x, y, width, depth, height) in enumerate(plots):
        shell(k, x, y, width, depth, height, 0.25 * math.sin(i * 2.1), i * 0.9)
        with k.act(BREACH, i * 0.31):
            house(k, x, y, width * 0.96, depth * 0.96, height * 0.9, "#c9a26a", TILE, 0.25 * math.sin(i * 2.1))
    for i, tall in enumerate((0.62, 0.3, 0.52, 0.18)):
        k.lathe([(0.06, 0), (0.046, 0.04), (0.042, tall)], (-0.36 + i * 0.24, -0.86, 0), "#b3a482", 9)
    k.tube([(0.5, -0.86, 0.045), (0.92, -0.72, 0.045)], 0.044, "#b3a482", 9)
    for i in range(16):
        angle, radius = i * 2.4, 0.3 + 0.045 * i
        k.box((0.07, 0.05, 0.04), (radius * math.cos(angle), radius * math.sin(angle), 0.02), "#8a7657" if i % 3 else "#4a3b2c", rot=(0, 0.3, angle))
    for i, (x, y, size) in enumerate(((0, 0.05, 0.2), (-0.68, 0.32, 0.13), (0.5, -0.4, 0.15), (0.62, 0.36, 0.1))):
        blaze(k, x, y, 0.06, size, i * 0.31)
        plume(k, x, y, 0.5, 0.1 + size * 0.2, 5, "#6d6457", i * 0.13)
    return k


MODELS = {
    "battle": battle,
    "bronzebattle": bronzebattle,
    "powder": powder,
    "siege": storm,
    "bombard": lambda: storm(True),
    "burning": burning,
}
