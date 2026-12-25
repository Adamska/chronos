import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

interface Budget {
  readonly folder: string;
  readonly each: number;
  readonly total: number;
  readonly zipped?: boolean;
}

const KB = 1000;
const MB = 1000 * KB;
const BUDGETS: readonly Budget[] = [
  { folder: ".next/static/chunks", each: 260 * KB, total: 3.2 * MB, zipped: true },
  { folder: "public/covers", each: 280 * KB, total: 9 * MB },
  { folder: "public/steps", each: 170 * KB, total: 45 * MB },
  { folder: "public/models", each: 260 * KB, total: 8 * MB },
  { folder: "public/data", each: 700 * KB, total: 14 * MB },
  { folder: "public/textures", each: 2.5 * MB, total: 5 * MB },
];

const filesIn = (folder: string): readonly string[] =>
  readdirSync(folder, { recursive: true, withFileTypes: true }).flatMap((entry) => (entry.isFile() && !entry.name.endsWith(".map") ? [join(entry.parentPath, entry.name)] : []));

const problems: string[] = [];
for (const { folder, each, total, zipped } of BUDGETS) {
  const sizes = filesIn(folder).map((file) => ({ file, size: zipped ? gzipSync(readFileSync(file)).length : statSync(file).size }));
  const sum = sizes.reduce((bytes, { size }) => bytes + size, 0);
  const heaviest = Math.max(0, ...sizes.map(({ size }) => size));
  console.log(`${folder}: ${sizes.length} files, ${(sum / MB).toFixed(1)} of ${(total / MB).toFixed(1)} MB, heaviest ${Math.round(heaviest / KB)} of ${Math.round(each / KB)} KB`);
  if (sum > total) problems.push(`${folder} weighs ${(sum / MB).toFixed(1)} MB`);
  sizes.filter(({ size }) => size > each).forEach(({ file, size }) => problems.push(`${file} weighs ${Math.round(size / KB)} KB`));
}
if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
