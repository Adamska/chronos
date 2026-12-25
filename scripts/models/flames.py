from kit import FLAME


def blaze(k, x, y, z, size, seed=0.0):
    for i, (dx, dy, tall) in enumerate(((0, 0, 1.0), (0.5, 0.2, 0.7), (-0.45, 0.25, 0.75), (0.1, -0.5, 0.65))):
        with k.move(FLAME, (x + dx * size, y + dy * size, z), i * 0.27 + seed, 0.6):
            k.lathe([(0.02, 0), (0.42 * size, 0.28 * size * tall), (0.3 * size, 0.8 * size * tall), (0.01, 1.7 * size * tall)], (x + dx * size, y + dy * size, z), ["#d9822b", "#c1531d", "#e8b04a", "#b8431a"][i], 7, crease=70)
