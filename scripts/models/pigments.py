PLAIN, WOOD, MASONRY, TILE, CLOTH, FOLIAGE = range(6)

PIGMENTS = {
    "ochre": ("#80602c", "#b48c48", "#d8b97e"),
    "sienna": ("#54301d", "#875132", "#b57f58"),
    "vermilion": ("#6b2218", "#a3412a", "#c97555"),
    "lapis": ("#23344a", "#416080", "#8199a8"),
    "verdigris": ("#2f463b", "#577867", "#94a98f"),
    "smoke": ("#211b16", "#4a4037", "#81766a"),
    "lead": ("#a89a7c", "#cfc1a0", "#efe6cd"),
    "gold": ("#83601f", "#bd913c", "#e5c477"),
}


def channels(value):
    value = value.lstrip("#")
    return tuple(int(value[i : i + 2], 16) / 255 for i in (0, 2, 4))


def distance(a, b):
    mean = (a[0] + b[0]) / 2
    red, green, blue = (a[i] - b[i] for i in range(3))
    return (2 + mean) * red * red + 4 * green * green + (3 - mean) * blue * blue


def nearest(value):
    wanted = channels(value)
    vivid = (max(wanted) - min(wanted)) / max(max(wanted), 0.01)
    families = {name: shades for name, shades in PIGMENTS.items() if vivid > 0.24 or name in ("smoke", "lead")}
    return min(((family, shade) for family, shades in families.items() for shade in shades), key=lambda entry: distance(wanted, channels(entry[1])))


def stuff_for(family, shade, shape, building):
    dark = shade == PIGMENTS[family][0]
    if family == "verdigris" and shape in ("ball", "cone") and building:
        return FOLIAGE
    if family == "sienna":
        return WOOD
    if not building:
        return PLAIN
    if family == "vermilion" or (family == "smoke" and shape in ("prism", "cone")):
        return TILE
    if family == "gold" or dark:
        return PLAIN
    return MASONRY
