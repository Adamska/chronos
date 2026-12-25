import { execFileSync } from "node:child_process";
import { mkdtemp, mkdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import sharp from "sharp";

const BLENDER = process.env.BLENDER ?? "blender";
const WIDTH = 1500;
const COLUMNS = 5;
const PLATES: Readonly<Record<string, readonly string[]>> = {
  monuments: ["pyramids", "ziggurat", "temple", "colosseum", "petra", "hagiasophia", "angkor", "lalibela", "tajmahal", "basil", "himeji", "potala", "zimbabwe", "steppyramid", "eiffel"],
  ships: ["galley", "longship", "dhow", "junk", "canoe", "carrack", "frigate", "clipper", "steamer", "warship"],
  peoples: ["phalanx", "legion", "steppe", "knights", "samurai", "mandekalu", "jaguars", "impi", "janissaries", "caravan", "monks", "farmers", "scribes", "elephants", "poilus"],
};

const folder = await mkdtemp(path.join(tmpdir(), "plates-"));
await mkdir("public/plates", { recursive: true });
for (const [name, models] of Object.entries(PLATES)) {
  const raw = path.join(folder, `${name}.png`);
  execFileSync(BLENDER, ["-b", "--factory-startup", "-P", "scripts/models/preview.py", "--", raw, ...models], { env: { ...process.env, PLATE: String(COLUMNS) }, stdio: "ignore" });
  const drawing = await sharp(raw).linear([2.15, 2.05, 1.95, 1], [14, 12, 8, 0]).modulate({ saturation: 0.9 }).resize(WIDTH).toBuffer({ resolveWithObject: true });
  const { width, height } = drawing.info;
  const paper = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><defs><radialGradient id="a" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#ecdcb6"/><stop offset="1" stop-color="#d3b985"/></radialGradient><filter id="n"><feTurbulence baseFrequency="0.7" numOctaves="3"/><feColorMatrix values="0 0 0 0 0.35 0 0 0 0 0.24 0 0 0 0 0.12 0 0 0 0.11 0"/></filter></defs><rect width="100%" height="100%" fill="url(#a)"/><rect width="100%" height="100%" filter="url(#n)"/><g fill="none" stroke="#5a3c1c"><rect x="16" y="16" width="${width - 32}" height="${height - 32}" stroke-width="2"/><rect x="23" y="23" width="${width - 46}" height="${height - 46}" stroke-width="0.8"/></g></svg>`);
  const { size } = await sharp(paper).composite([{ input: drawing.data }]).webp({ quality: 74 }).toFile(`public/plates/${name}.webp`);
  console.log(name, `${width}x${height}`, `${(size / 1024).toFixed(0)} KB`);
}
