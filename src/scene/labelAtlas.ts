import { CanvasTexture, LinearFilter, LinearMipmapLinearFilter, SRGBColorSpace } from "three";

export type GroundStyle = "sea" | "land" | "river" | "realm" | "region";

export interface AtlasEntry {
  readonly text: string;
  readonly style: GroundStyle;
}

export interface AtlasCell {
  readonly rect: readonly [number, number, number, number];
  readonly aspect: number;
}

const WIDTH = 4096;
const MAX_HEIGHT = 4096;
const LINE = 84;
const FONT_SIZE = 54;
const PADDING = 20;

const STYLES: Record<GroundStyle, { readonly font: string; readonly spacing: number; readonly upper: boolean; readonly fill: string; readonly halo: string }> = {
  sea: { font: "italic 500", spacing: 5, upper: false, fill: "#d8cba8", halo: "rgba(9, 16, 19, 0.6)" },
  land: { font: "italic 500", spacing: 6, upper: false, fill: "#3a2815", halo: "rgba(222, 196, 148, 0.8)" },
  river: { font: "italic 500", spacing: 4, upper: false, fill: "#173c46", halo: "rgba(222, 200, 156, 0.5)" },
  region: { font: "600", spacing: 2, upper: false, fill: "#24170b", halo: "rgba(226, 203, 160, 0.86)" },
  realm: { font: "600", spacing: 9, upper: true, fill: "#24170b", halo: "rgba(226, 203, 160, 0.86)" },
};

function serifFamily(): string {
  const family = getComputedStyle(document.body).getPropertyValue("--font-serif").trim();
  return family ? `${family}, Georgia, serif` : "Georgia, serif";
}

interface Plan {
  readonly entry: AtlasEntry;
  readonly glyphs: readonly string[];
  readonly advances: readonly number[];
  readonly width: number;
  readonly x: number;
  readonly y: number;
}

function ink(context: CanvasRenderingContext2D, { entry, glyphs, advances, x, y }: Plan, font: string): void {
  const style = STYLES[entry.style];
  context.font = font;
  for (const pass of ["halo", "fill"] as const) {
    let pen = x + PADDING;
    glyphs.forEach((glyph, index) => {
      if (pass === "halo") {
        context.strokeStyle = style.halo;
        context.lineWidth = 9;
        context.shadowColor = style.halo;
        context.shadowBlur = 12;
        context.strokeText(glyph, pen, y + LINE / 2);
        context.shadowBlur = 0;
      } else {
        context.fillStyle = style.fill;
        context.fillText(glyph, pen, y + LINE / 2);
      }
      pen += advances[index] ?? 0;
    });
  }
}

export async function buildLabelAtlas(entries: readonly AtlasEntry[]): Promise<{ readonly texture: CanvasTexture; readonly cells: readonly (AtlasCell | null)[] }> {
  const family = serifFamily();
  await Promise.all(Object.values(STYLES).map((style) => document.fonts.load(`${style.font} ${FONT_SIZE}px ${family}`).catch(() => [])));
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) throw new Error("No 2D context for label atlas");
  let x = 0;
  let y = 0;
  const plans = entries.map((entry): Plan => {
    const style = STYLES[entry.style];
    const glyphs = [...(style.upper ? entry.text.toLocaleUpperCase() : entry.text)];
    context.font = `${style.font} ${FONT_SIZE}px ${family}`;
    const advances = glyphs.map((glyph) => context.measureText(glyph).width + style.spacing);
    const width = Math.min(WIDTH, Math.ceil(advances.reduce((sum, advance) => sum + advance, 0) - style.spacing + PADDING * 2));
    if (x + width > WIDTH) {
      x = 0;
      y += LINE;
    }
    const plan: Plan = { entry, glyphs, advances, width, x, y };
    x += width;
    return plan;
  });
  const height = Math.min(MAX_HEIGHT, y + LINE);
  canvas.width = WIDTH;
  canvas.height = height;
  context.textBaseline = "middle";
  context.lineJoin = "round";
  const cells = plans.map((plan): AtlasCell | null => {
    if (plan.y + LINE > height) return null;
    ink(context, plan, `${STYLES[plan.entry.style].font} ${FONT_SIZE}px ${family}`);
    return { rect: [plan.x / WIDTH, 1 - (plan.y + LINE) / height, plan.width / WIDTH, LINE / height], aspect: plan.width / LINE };
  });
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.magFilter = LinearFilter;
  texture.anisotropy = 4;
  return { texture, cells };
}
