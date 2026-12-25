import math

from beings import BLUE, BRONZE, IRON, LINEN, OCHRE, RED, WOOD, person
from kit import CLOTH, FLAME, SMOKE, Kit


def blaze(k, x, y, z, size, seed=0.0):
    for i, (dx, dy, tall) in enumerate(((0, 0, 1.0), (0.5, 0.2, 0.7), (-0.45, 0.25, 0.75), (0.1, -0.5, 0.65))):
        with k.move(FLAME, (x + dx * size, y + dy * size, z), i * 0.27 + seed, 0.6):
            k.lathe([(0.02, 0), (0.42 * size, 0.28 * size * tall), (0.3 * size, 0.8 * size * tall), (0.01, 1.7 * size * tall)], (x + dx * size, y + dy * size, z), ["#d9822b", "#c1531d", "#e8b04a", "#b8431a"][i], 7, crease=70)


def plume(k, x, y, z, size, count=5, color="#5f574c", seed=0.0):
    for i in range(count):
        with k.move(SMOKE, (x, y, z), i / count + seed, 1.0):
            k.ball(size, (x, y, z), color, 1)


def battle():
    k = Kit()
    ours = person(RED, "conical", IRON, "kite", "spear", shield_color=RED, stride=0.5)
    ours_sword = person("#5c4a34", "conical", IRON, "kite", "sword", shield_color=OCHRE, stride=0.5)
    theirs = person(BLUE, "conical", BRONZE, "round", "sword", shield_color=BLUE, stride=0.5)
    theirs_spear = person(LINEN, "conical", BRONZE, "round", "spear", shield_color=BRONZE, stride=0.5)
    for i, x in enumerate((-0.66, -0.22, 0.24, 0.68)):
        k.stamp(ours if i % 2 else ours_sword, x, -0.36 - 0.08 * (i % 2), 0, yaw=0.12 * (i - 1.5), phase=i * 0.23)
        k.stamp(theirs if i % 2 else theirs_spear, x + 0.08, 0.36 + 0.09 * (i % 2), 0, yaw=math.pi + 0.1 * (i - 1.5), phase=i * 0.31 + 0.12)
    for x, y, color in ((-0.45, -0.95, RED), (0.42, 0.95, BLUE)):
        k.tube([(x, y, 0), (x, y, 1.75)], 0.022, WOOD, 6)
        with k.move(CLOTH, (x, y, 1.6), 0, 0.3):
            k.sheet(lambda u, v, x=x, y=y: (x + 0.02 + u * 0.62, y, 1.72 - v * 0.4 - u * 0.05), 8, 3, color, 0.014)
    return k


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
    k = Kit()
    plots = ((-0.02, 0.05, 0.5, 0.62, 0.5), (-0.68, 0.32, 0.36, 0.5, 0.36), (0.62, 0.36, 0.4, 0.44, 0.4), (-0.52, -0.46, 0.42, 0.36, 0.34), (0.5, -0.4, 0.36, 0.5, 0.42), (0.02, 0.78, 0.44, 0.32, 0.3))
    for i, (x, y, width, depth, height) in enumerate(plots):
        shell(k, x, y, width, depth, height, 0.25 * math.sin(i * 2.1), i * 0.9)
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
    "burning": burning,
}
