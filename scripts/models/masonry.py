import math

from beings import DARK, GOLD, WOOD
from places import SLATE, STONE


def arch(k, width, height, at, color=DARK, yaw=0.0, depth=0.02):
    rise = [(math.cos(a) * width / 2, height - width / 2 + math.sin(a) * width / 2) for a in [math.pi * i / 6 for i in range(7)]]
    k.prism([(-width / 2, 0), (width / 2, 0), *rise], depth, at, color, (0, 0, yaw))


def ring(count, radius, squash=1.0, start=0.0):
    for i in range(count):
        a = start + i * math.tau / count
        yield math.cos(a) * radius, math.sin(a) * radius * squash, a


def sweep(k, width, depth, at, color=SLATE, lift=0.2):
    with k.at(*at, scale=(width, depth, max(width, depth))):
        k.lathe([(0.72, 0.03), (0.6, 0.028), (0.42, 0.11), (0.3, lift)], (0, 0, 0), color, 4, 0.1, rot=(0, 0, math.pi / 4), crease=20)


def hall(k, x, y, width, depth, height, wall, roof=SLATE, posts=5, z=0.0):
    k.box((width * 1.16, depth * 1.2, 0.08), (x, y, z + 0.04), STONE)
    k.box((width * 0.86, depth * 0.76, height), (x, y, z + 0.08 + height / 2), wall)
    for i in range(posts):
        k.lathe([(0.028, 0), (0.024, height)], (x + (i / (posts - 1) - 0.5) * width * 0.96, y + depth * 0.46, z + 0.08), wall, 6)
    sweep(k, width, depth, (x, y, z + 0.08 + height), roof)


def palm(k, x, y, size=1.0, seed=0.0):
    k.tube([(x, y, 0), (x + 0.03 * size, y, 0.25 * size), (x + 0.02 * size, y, 0.5 * size)], [0.026 * size, 0.02 * size, 0.018 * size], WOOD, 5)
    for i in range(7):
        a = seed + i * math.tau / 7
        k.prism([(0, 0), (0.14 * size, 0.06 * size), (0.28 * size, -0.05 * size), (0.13 * size, 0.02 * size)], 0.05 * size, (x + 0.02 * size, y, 0.5 * size), "#4f6b4a", (0, 0, a))


def tree(k, x, y, size=1.0, color="#4f6b4a"):
    k.tube([(x, y, 0), (x, y, 0.2 * size)], 0.025 * size, WOOD, 5)
    k.ball((0.14 * size, 0.13 * size, 0.18 * size), (x, y, 0.32 * size), color, 1)


def cypress(k, x, y, size=1.0):
    k.cone(0.07 * size, 0.005, 0.55 * size, (x, y, 0.05), "#2f463b", 7)


def onion(k, x, y, z, radius, color, sides=14):
    k.lathe([(radius * 0.7, 0), (radius, radius * 0.45), (radius * 0.94, radius * 0.9), (radius * 0.5, radius * 1.5), (radius * 0.1, radius * 2.0), (0.004, radius * 2.3)], (x, y, z), color, sides, 0.3, crease=60)
    k.ball(radius * 0.12, (x, y, z + radius * 2.3), GOLD, 1, metal=0.9)


def stairs(k, width, run, rise, at, color, yaw=0.0, steps=5):
    with k.at(*at, yaw=yaw):
        for i in range(steps):
            k.box((width, run * (steps - i) / steps, rise / steps + 0.002), (0, run * (steps - i) / steps / 2, rise * (i + 0.5) / steps), color)
