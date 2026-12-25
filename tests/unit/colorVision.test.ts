import { describe, expect, it } from "vitest";
import { LANGUAGE_STYLES, RELIGION_STYLES } from "@/data/world/regionStyles";
import { type Vision, closestPair } from "@/lib/colorVision";
import { ARC_KIND_COLORS, LAYER_COLORS } from "@/scene/temporal";

const VISIONS: readonly Vision[] = ["normal", "deutan", "protan"];
const colors = (styles: Readonly<Record<string, { readonly color: string }>>) => Object.values(styles).map((style) => style.color);

describe.each(VISIONS)("palettes under %s vision", (vision) => {
  it.each([
    ["religions", colors(RELIGION_STYLES), 6],
    ["languages", colors(LANGUAGE_STYLES), 3.5],
    ["arcs", Object.values(ARC_KIND_COLORS), 3],
    ["layers", Object.values(LAYER_COLORS), 3],
  ] as const)("keeps %s apart", (_, palette, minimum) => {
    const { distance, pair } = closestPair(palette, vision);
    expect(distance, pair.join(" ")).toBeGreaterThan(minimum);
  });
});
