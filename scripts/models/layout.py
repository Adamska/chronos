import math

from places import STONE, rampart


def noise(i, seed):
    return math.sin(i * 12.9898 + seed * 78.233) * 43758.5453 % 1.0


def lattice(columns, rows, gap):
    for i in range(columns * rows):
        yield i, (i % columns - (columns - 1) / 2) * gap, (i // columns - (rows - 1) / 2) * gap


def walled(k, points, height, color=STONE, towers=None):
    for a, b in zip(points, points[1:] + points[:1]):
        rampart(k, a, b, height, color, 0.08)
        if towers:
            towers(a)
