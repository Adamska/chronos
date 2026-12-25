import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { gunzipSync, gzipSync } from "node:zlib";
import { MeshoptSimplifier } from "meshoptimizer";

interface Head {
  vertices: number;
  indices: number;
  size: number;
  levels?: readonly number[];
}

const BUDGETS = [1500, 420] as const;
const ERRORS = [0.03, 0.12] as const;
const [folder = "public/models", ...wanted] = process.argv.slice(2);

await MeshoptSimplifier.ready;

for (const file of readdirSync(folder).filter((name) => name.endsWith(".bin") && (wanted.length === 0 || wanted.includes(name.slice(0, -4))))) {
  const stored = readFileSync(join(folder, file));
  const bytes = stored[0] === 0x1f && stored[1] === 0x8b ? gunzipSync(stored) : stored;
  const headLength = bytes.readUInt32LE(0);
  const head = JSON.parse(bytes.subarray(4, 4 + headLength).toString()) as Head;
  const body = 4 + headLength;
  const count = head.vertices;
  const stride = 28;
  const positions = new Float32Array(count * 3);
  const attributes = new Float32Array(count * 6);
  for (let i = 0; i < count; i += 1) {
    for (let axis = 0; axis < 3; axis += 1) positions[i * 3 + axis] = bytes.readInt16LE(body + i * 8 + axis * 2) / 32767;
    for (let axis = 0; axis < 3; axis += 1) attributes[i * 6 + axis] = bytes.readInt8(body + count * 8 + i * 4 + axis) / 127;
    for (let axis = 0; axis < 3; axis += 1) attributes[i * 6 + 3 + axis] = bytes.readUInt8(body + count * 12 + i * 4 + axis) / 255;
  }
  const start = body + count * stride;
  const full = head.levels?.[0] ?? head.indices;
  const indices = new Uint32Array(full);
  for (let i = 0; i < full; i += 1) indices[i] = bytes.readUInt16LE(start + i * 2);
  const levels: Uint32Array[] = [indices];
  BUDGETS.forEach((budget, slot) => {
    const target = Math.min(full, budget * 3);
    const [simplified] = MeshoptSimplifier.simplifyWithAttributes(indices, positions, 3, attributes, 6, [0.2, 0.2, 0.2, 0.25, 0.25, 0.25], null, target, ERRORS[slot] ?? 0.1, ["Prune"]);
    levels.push(simplified);
  });
  const nextHead = Buffer.from(JSON.stringify({ vertices: count, indices: full, size: head.size, levels: levels.map((level) => level.length) }));
  const padded = Buffer.concat([nextHead, Buffer.alloc((4 - (nextHead.length % 4)) % 4, " ")]);
  const length = Buffer.alloc(4);
  length.writeUInt32LE(padded.length);
  writeFileSync(join(folder, file), gzipSync(Buffer.concat([length, padded, bytes.subarray(body, start), ...levels.map((level) => Buffer.from(new Uint16Array(level).buffer))]), { level: 9 }));
  console.log(file, levels.map((level) => level.length / 3).join(" / "));
}
