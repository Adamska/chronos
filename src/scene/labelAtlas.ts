import { CanvasTexture, LinearFilter, LinearMipmapLinearFilter, SRGBColorSpace } from "three";

export type GroundStyle = "sea" | "land" | "realm";

export interface AtlasEntry {
  readonly text: string;
  readonly style: GroundStyle;
}

export interface AtlasCell {
  readonly rect: readonly [number, number, number, number];
  readonly aspect: number;
}

const WIDTH = 2048;
const HEIGHT = 2048;
const LINE = 60;
const FONT_SIZE = 37;
const PADDING = 14;

const STYLES: Record<GroundStyle, { readonly font: string; readonly spacing: number; readonly upper: boolean; readonly fill: string; readonly halo: string }> = {
  sea: { font: "italic 500", spacing: 5, upper: false, fill: "#cfc3a2", halo: "rgba(9, 16, 19, 0.6)" },
  land: { font: "italic 500", spacing: 7, upper: false, fill: "#3a2815", halo: "rgba(222, 196, 148, 0.55)" },
  realm: { font: "600", spacing: 11, upper: true, fill: "#24170b", halo: "rgba(226, 203, 160, 0.72)" },
};

function serifFamily(): string {
  const family = getComputedStyle(document.body).getPropertyValue("--font-serif").trim();
  return family ? `${family}, Georgia, serif` : "Georgia, serif";
}

export async function buildLabelAtlas(entries: readonly AtlasEntry[]): Promise<{ readonly texture: CanvasTexture; readonly cells: readonly (AtlasCell | null)[] }> {
  const family = serifFamily();
  await Promise.all(Object.values(STYLES).map((style) => document.fonts.load(`${style.font} ${FONT_SIZE}px ${family}`).catch(() => [])));
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("No 2D context for label atlas");
  context.textBaseline = "middle";
  context.lineJoin = "round";
  let x = 0;
  let y = 0;
  const cells = entries.map((entry): AtlasCell | null => {
    const style = STYLES[entry.style];
    const glyphs = [...(style.upper ? entry.text.toLocaleUpperCase() : entry.text)];
    context.font = `${style.font} ${FONT_SIZE}px ${family}`;
    const advances = glyphs.map((glyph) => context.measureText(glyph).width + style.spacing);
    const width = Math.min(WIDTH, Math.ceil(advances.reduce((sum, advance) => sum + advance, 0) - style.spacing + PADDING * 2));
    if (x + width > WIDTH) {
      x = 0;
      y += LINE;
    }
    if (y + LINE > HEIGHT) return null;
    for (const pass of ["halo", "fill"] as const) {
      let pen = x + PADDING;
      glyphs.forEach((glyph, index) => {
        if (pass === "halo") {
          context.strokeStyle = style.halo;
          context.lineWidth = 7;
          context.shadowColor = style.halo;
          context.shadowBlur = 9;
          context.strokeText(glyph, pen, y + LINE / 2);
          context.shadowBlur = 0;
        } else {
          context.fillStyle = style.fill;
          context.fillText(glyph, pen, y + LINE / 2);
        }
        pen += advances[index] ?? 0;
      });
    }
    const cell: AtlasCell = { rect: [x / WIDTH, 1 - (y + LINE) / HEIGHT, width / WIDTH, LINE / HEIGHT], aspect: width / LINE };
    x += width;
    return cell;
  });
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.magFilter = LinearFilter;
  texture.anisotropy = 4;
  return { texture, cells };
}
