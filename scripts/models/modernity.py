import math

from antiquity import scaffold
from beings import BLUE, DARK, GOLD, GREEN, IRON, LINEN, OCHRE, RED, WOOD, person
from kit import FLAME, SMOKE, WHEEL, Kit
from masonry import arch, onion, ring, stairs, tree
from places import MARBLE, PLASTER, SAND, SLATE, STONE, gable, house
from sanctuaries import dome


def tajmahal():
    k = Kit(building=True)
    white = "#efe6cd"
    k.box((1.9, 1.9, 0.14), (0, 0, 0.07), white)
    k.box((1.0, 1.0, 0.56), (0, 0, 0.42), white)
    for turn in range(4):
        with k.at(yaw=turn * math.pi / 2):
            k.box((0.42, 0.06, 0.66), (0, 0.5, 0.47), white)
            arch(k, 0.28, 0.52, (0, 0.535, 0.14), "#4a4037")
            for x in (-0.36, 0.36):
                for z in (0.18, 0.42):
                    arch(k, 0.13, 0.2, (x, 0.503, z), "#81766a")
    k.lathe([(0.3, 0), (0.3, 0.18)], (0, 0, 0.7), white, 18)
    onion(k, 0, 0, 0.88, 0.34, white, 20)
    for x in (-0.33, 0.33):
        for y in (-0.33, 0.33):
            k.lathe([(0.1, 0), (0.1, 0.1)], (x, y, 0.7), white, 8)
            onion(k, x, y, 0.8, 0.1, white, 10)
            k.lathe([(0.07, 0), (0.05, 0.92), (0.075, 0.94), (0.075, 0.97), (0.05, 0.98), (0.01, 1.12)], (x * 2.6, y * 2.6, 0.14), white, 9)
    k.box((0.16, 1.0, 0.02), (0, 1.4, 0.01), "#577867")
    scaffold(k, 1.3, 1.3, 1.3)
    return k


def kremlin():
    k = Kit(building=True)
    k.box((1.0, 1.0, 0.2), (0, 0, 0.1), LINEN)
    k.lathe([(0.2, 0), (0.18, 0.7), (0.14, 0.9), (0.02, 1.5)], (0, 0, 0.2), RED, 8, crease=20)
    onion(k, 0, 0, 1.66, 0.09, GOLD)
    colors = ["#577867", "#a3412a", "#416080", "#b48c48"]
    for i, (x, y, _) in enumerate(ring(8, 0.42)):
        height = 0.62 if i % 2 else 0.44
        k.lathe([(0.12, 0), (0.11, height)], (x, y, 0.2), RED, 8)
        onion(k, x, y, 0.2 + height, 0.13, colors[i % 4])
    for side in (-1, 1):
        k.box((0.6, 0.1, 0.34), (side * 0.9, -0.6, 0.17), "#a3412a")
        k.box((0.18, 0.18, 0.8), (side * 1.15, -0.6, 0.4), "#a3412a", 0.86)
        k.cone(0.13, 0.005, 0.44, (side * 1.15, -0.6, 0.8), "#2f463b", 4, (0, 0, math.pi / 4))
        k.ball(0.04, (side * 1.15, -0.6, 1.27), GOLD, 1, metal=0.9)
    return k


def chateau():
    k = Kit(building=True)
    for x, y, width, depth in ((0, -0.4, 1.7, 0.4), (-0.75, 0.15, 0.36, 0.8), (0.75, 0.15, 0.36, 0.8)):
        k.box((width, depth, 0.44), (x, y, 0.22), "#d8c7a0")
        k.box((width, depth, 0.2), (x, y, 0.54), SLATE, 0.72)
    k.box((0.42, 0.5, 0.56), (0, -0.36, 0.28), LINEN)
    k.box((0.42, 0.5, 0.24), (0, -0.36, 0.68), SLATE, 0.6)
    for i in range(9):
        if abs(i - 4) > 0:
            arch(k, 0.07, 0.15, (-0.72 + i * 0.18, -0.196, 0.05), "#4a4037")
            arch(k, 0.07, 0.13, (-0.72 + i * 0.18, -0.196, 0.25), "#4a4037")
    arch(k, 0.13, 0.3, (0, -0.106, 0), "#4a4037")
    k.box((1.0, 0.7, 0.015), (0, 0.3, 0.008), "#d8b97e")
    for x in (-0.5, 0.5):
        for i in range(3):
            tree(k, x * 0.6, 0.85 + i * 0.16, 0.42)
    k.lathe([(0.1, 0), (0.1, 0.05), (0.03, 0.08), (0.04, 0.2)], (0, 0.42, 0), MARBLE, 12)
    return k


def eiffel():
    k = Kit(building=True)
    iron = "#6d4a2b"
    for x in (-1, 1):
        for y in (-1, 1):
            points = [(x * 0.52, y * 0.52, 0), (x * 0.36, y * 0.36, 0.36), (x * 0.2, y * 0.2, 0.8), (x * 0.09, y * 0.09, 1.3), (0, 0, 2.0)]
            k.tube(points, [0.09, 0.075, 0.05, 0.034, 0.012], iron, 4, 0.2)
    for z, size in ((0.36, 0.88), (0.8, 0.52), (1.62, 0.16)):
        k.box((size, size, 0.045), (0, 0, z), iron)
    for turn in range(4):
        with k.at(yaw=turn * math.pi / 2):
            k.tube([(math.cos(a) * 0.4, 0.44, math.sin(a) * 0.28 + 0.04) for a in [math.pi * i / 8 for i in range(9)]], 0.018, iron, 4)
            for i in range(5):
                z, r = 0.45 + i * 0.16, 0.34 - i * 0.052
                k.tube([(-r, r, z), (r, r, z + 0.13)], 0.01, iron, 3)
                k.tube([(r, r, z), (-r, r, z + 0.13)], 0.01, iron, 3)
    for i in range(8):
        a = i * math.tau / 8 + 0.4
        house(k, math.cos(a) * 1.0, math.sin(a) * 1.0, 0.26, 0.3, 0.26, "#d8c7a0", SLATE, a)
    return k


def crystalpalace():
    k = Kit(building=True)
    glass = "#8199a8"
    k.box((2.2, 0.8, 0.3), (0, 0, 0.15), glass)
    k.box((2.2, 0.5, 0.22), (0, 0, 0.41), glass)
    k.box((0.5, 1.0, 0.52), (0, 0, 0.26), glass)
    k.lathe([(0.25, 0), (0.25, 1.0)], (0, -0.5, 0.52), glass, 16, 0.2, rot=(-math.pi / 2, 0, 0))
    for i in range(15):
        x = -1.08 + i * 0.154
        k.box((0.018, 0.82, 0.3), (x, 0, 0.152), LINEN)
        k.box((0.018, 0.52, 0.22), (x, 0, 0.412), LINEN)
    for i in range(5):
        k.tube([(-1.0 + i * 0.5, 0, 0.5), (-1.0 + i * 0.5, 0, 0.78)], 0.008, WOOD, 4)
        k.box((0.12, 0.006, 0.07), (-0.94 + i * 0.5, 0, 0.74), [RED, BLUE, OCHRE][i % 3])
    for i in range(6):
        tree(k, -1.05 + i * 0.42, 0.72, 0.5)
    return k


def ironbridge():
    k = Kit(building=True)
    k.box((2.4, 0.7, 0.03), (0, 0, 0.015), "#577867")
    for side in (-1, 1):
        k.box((0.5, 0.62, 0.66), (side * 1.05, 0, 0.33), STONE, 0.86)
        for y in (-0.17, 0.0, 0.17):
            for r in (0.78, 0.68):
                k.tube([(side * math.cos(a) * r, y, math.sin(a) * r * 0.86 + 0.03) for a in [math.pi * i / 16 for i in range(9)]], 0.02, "#4a2f26", 4, 0.3)
    k.box((2.2, 0.44, 0.05), (0, 0, 0.74), "#54301d")
    for i in range(17):
        for y in (-0.21, 0.21):
            k.box((0.015, 0.015, 0.14), (-1.0 + i * 0.125, y, 0.83), "#4a2f26")
    for y in (-0.21, 0.21):
        k.box((2.1, 0.02, 0.02), (0, y, 0.9), "#4a2f26")
    k.prism([(-0.3, 0.02), (0.3, 0.02), (0.38, 0.12), (-0.38, 0.12)], 0.16, (0.1, 0.2, 0), WOOD)
    return k


def lock():
    k = Kit(building=True)
    k.box((2.2, 0.56, 0.05), (0, 0, 0.025), "#416080")
    k.box((0.9, 0.5, 0.12), (0, 0, 0.08), "#577867")
    for side in (-1, 1):
        k.box((2.2, 0.26, 0.26), (0, side * 0.42, 0.13), STONE)
        for x in (-0.5, 0.5):
            k.box((0.05, 0.32, 0.3), (x + 0.06, side * 0.15, 0.15), WOOD, rot=(0, 0, side * 0.32))
            k.box((0.04, 0.5, 0.05), (x, side * 0.42, 0.33), WOOD, rot=(0, 0, side * 0.32))
    k.prism([(-0.36, 0), (0.34, 0), (0.42, 0.14), (-0.4, 0.14)], 0.24, (0, 0, 0.13), "#7c2a20")
    k.lathe([(0.05, 0), (0.05, 0.3)], (-0.1, 0, 0.28), DARK, 9)
    k.box((0.3, 0.16, 0.1), (0.05, 0, 0.3), LINEN)
    house(k, 0.75, 0.66, 0.3, 0.26, 0.24, LINEN, SLATE)
    k.stamp(person(BLUE, "kepi", stride=0), -0.7, 0.45, 0.26, scale=0.3)
    for i in range(3):
        tree(k, -1 + i * 0.36, -0.72, 0.6)
    return k


def furnace():
    k = Kit(building=True)
    k.box((1.0, 1.0, 0.1), (0, 0, 0.05), STONE)
    k.lathe([(0.34, 0), (0.42, 0.4), (0.26, 0.95), (0.28, 1.05)], (-0.25, 0, 0.1), "#7e4a35", 14)
    for z in (0.35, 0.65, 0.95):
        k.lathe([(0.41 - abs(z - 0.45) * 0.3, 0), (0.41 - abs(z - 0.45) * 0.3, 0.04)], (-0.25, 0, z), IRON, 14, 0.5)
    k.box((0.9, 0.34, 0.05), (0.32, 0, 0.92), IRON, rot=(0, 0.72, 0), metal=0.4)
    with k.move(FLAME, (-0.25, 0, 1.14), 0, 0.5):
        k.lathe([(0.12, 0), (0.17, 0.12), (0.02, 0.5)], (-0.25, 0, 1.14), "#d9822b", 8)
    k.lathe([(0.12, 0), (0.17, 0.05), (0.19, 0.24), (0.15, 0.24), (0.1, 0.08)], (0.42, 0.52, 0.1), IRON, 12, 0.6)
    k.cone(0.15, 0.15, 0.02, (0.42, 0.52, 0.3), "#d9822b", 12)
    for i in range(4):
        with k.move(SMOKE, (-0.25, 0, 1.3), i / 4, 1.0):
            k.ball(0.15, (-0.25, 0, 1.3), "#7d7467", 1)
    k.stamp(person("#74503c", "straw", weapon="hoe", strike=0.4, stride=0), 0.75, 0.6, 0.1, yaw=1.8, scale=0.55)
    return k


def waterwheel():
    k = Kit(building=True)
    house(k, -0.35, 0, 0.8, 1.0, 0.72, "#a39a88", SLATE)
    for i in range(3):
        for z in (0.16, 0.42):
            arch(k, 0.1, 0.17, (-0.6 + i * 0.25, 0.503, z))
    k.box((0.4, 1.7, 0.03), (0.42, 0, 0.015), "#416080")
    with k.move(WHEEL, (0.3, 0, 0.42), 0, 0.12):
        k.lathe([(0.46, 0), (0.46, 0.16), (0.4, 0.16), (0.4, 0)], (0.22, 0, 0.42), WOOD, 18, rot=(0, math.pi / 2, 0))
        for i in range(9):
            k.box((0.18, 0.03, 0.92), (0.3, 0, 0.42), WOOD, 1, (i * math.pi / 9, 0, 0))
    tree(k, -0.95, 0.6, 0.9)
    return k


def parliament():
    k = Kit(building=True)
    stairs(k, 1.3, 0.42, 0.24, (0, 0.5, 0), MARBLE)
    k.box((1.9, 1.0, 0.24), (0, 0, 0.12), MARBLE)
    k.box((1.8, 0.86, 0.44), (0, -0.04, 0.46), LINEN)
    for i in range(8):
        k.lathe([(0.045, 0), (0.038, 0.4), (0.055, 0.44)], (-0.49 + i * 0.14, 0.46, 0.24), MARBLE, 8)
    k.box((1.1, 0.2, 0.07), (0, 0.43, 0.71), MARBLE)
    gable(k, 1.14, 0.2, 0.2, (0, 0.43, 0.745), MARBLE)
    k.lathe([(0.32, 0), (0.32, 0.22)], (0, -0.05, 0.68), LINEN, 18)
    dome(k, (0, -0.05, 0.9), 0.31, "#7d8a86")
    for side in (-1, 1):
        k.tube([(side * 0.78, 0.4, 0.68), (side * 0.78, 0.4, 1.2)], 0.012, WOOD, 4)
        k.box((0.2, 0.008, 0.12), (side * 0.78 + 0.1, 0.4, 1.13), GREEN if side > 0 else RED)
    return k


def radiodish():
    k = Kit(building=True)
    k.box((0.7, 0.7, 0.12), (0, 0, 0.06), STONE)
    k.lathe([(0.2, 0), (0.1, 0.5)], (0, 0, 0.12), LINEN, 10)
    k.lathe([(0.05, 0), (0.42, 0.1), (0.72, 0.32), (0.7, 0.35), (0.4, 0.14), (0.05, 0.04)], (0, 0, 0.62), LINEN, 24, 0.2, rot=(-0.6, 0.2, 0), crease=60)
    for x, y, _ in ring(3, 0.4):
        k.tube([(x, y + 0.2, 0.95), (0.1, 0.45, 1.25)], 0.012, IRON, 4)
    house(k, 0.8, 0.3, 0.5, 0.3, 0.2, PLASTER, flat=True)
    k.box((0.1, 0.1, 0.02), (0.8, 0.3, 0.24), SAND)
    return k


MODELS = {"tajmahal": tajmahal, "kremlin": kremlin, "chateau": chateau, "eiffel": eiffel, "crystalpalace": crystalpalace, "ironbridge": ironbridge, "lock": lock, "furnace": furnace, "waterwheel": waterwheel, "parliament": parliament, "radiodish": radiodish}
