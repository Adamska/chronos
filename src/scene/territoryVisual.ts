import { BufferGeometry, Color, DataTexture, Float32BufferAttribute, LinearFilter, Mesh, RedFormat, ShaderMaterial, UnsignedByteType } from "three";
import { lonLatToVector3 } from "@/geo/sphericalMath";
import { type TerritoryBorders, stageAt } from "@/geo/territoryClient";
import { FIELD_RANGE, buildTerritoryField } from "@/geo/territoryField";
import { coastUniform } from "@/scene/sharedTextures";
import territoryFragment from "@/shaders/territory.frag";
import territoryVertex from "@/shaders/territory.vert";
import type { TerritoryZone } from "@/types/chronicle";

const RADIUS = 1.0012;
const GRID = 48;

interface Sheet {
  readonly west: number;
  readonly south: number;
  readonly width: number;
  readonly height: number;
}

export interface TerritoryVisual {
  readonly mesh: Mesh<BufferGeometry, ShaderMaterial>;
  readonly textures: readonly DataTexture[];
  readonly borders: TerritoryBorders | null;
}

function patchGeometry(sheet: Sheet): BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  for (let row = 0; row <= GRID; row += 1) {
    for (let column = 0; column <= GRID; column += 1) {
      const point = lonLatToVector3(sheet.west + (column / GRID) * sheet.width, sheet.south + (row / GRID) * sheet.height, RADIUS);
      positions.push(point.x, point.y, point.z);
      uvs.push(column / GRID, row / GRID);
      if (row === GRID || column === GRID) continue;
      const corner = row * (GRID + 1) + column;
      indices.push(corner, corner + 1, corner + GRID + 1, corner + 1, corner + GRID + 2, corner + GRID + 1);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  return geometry;
}

function fieldTexture(data: Uint8Array<ArrayBuffer>, columns: number, rows: number): DataTexture {
  const texture = new DataTexture(data, columns, rows, RedFormat, UnsignedByteType);
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearFilter;
  texture.unpackAlignment = 1;
  texture.needsUpdate = true;
  return texture;
}

function borderFuzz(year: number, known: boolean): number {
  if (!known) return year < 1000 ? 0.9 : 0.5;
  return year < 0 ? 0.3 : 0;
}

export function buildTerritory(zone: TerritoryZone, borders: TerritoryBorders | null, year: number): TerritoryVisual {
  const drawn = borders ? null : buildTerritoryField(zone.polygon);
  const textures = borders
    ? borders.stages.map((stage) => fieldTexture(stage.data, borders.columns, borders.rows))
    : drawn
      ? [fieldTexture(drawn.data, drawn.size, drawn.size)]
      : [];
  const stage = borders ? stageAt(borders, year) : 0;
  const material = new ShaderMaterial({
    vertexShader: territoryVertex,
    fragmentShader: territoryFragment,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    uniforms: {
      uField: { value: textures[stage] },
      uNext: { value: textures[stage] },
      uMorph: { value: 0 },
      uZero: { value: borders ? 0.5 : 0.25 },
      uSpan: { value: borders ? borders.range * 2 : FIELD_RANGE },
      uCoast: coastUniform,
      uColor: { value: new Color(zone.color) },
      uOpacity: { value: 0 },
      uGrowth: { value: 0 },
      uDepth: { value: borders?.stages[stage]?.depth ?? drawn?.depth ?? 0 },
      uPattern: { value: 0 },
      uFuzz: { value: borderFuzz(zone.startYear, borders !== null) },
    },
  });
  const mesh = new Mesh(patchGeometry(borders ?? (drawn as Sheet)), material);
  mesh.renderOrder = 3;
  mesh.visible = false;
  return { mesh, textures, borders };
}

export function releaseTerritory({ mesh, textures }: TerritoryVisual): void {
  mesh.geometry.dispose();
  mesh.material.dispose();
  textures.forEach((texture) => texture.dispose());
}

export function morphTerritory({ mesh, textures, borders }: TerritoryVisual, year: number, delta: number): void {
  const { uField, uNext, uMorph } = mesh.material.uniforms;
  if (!borders || textures.length < 2 || !uField || !uNext || !uMorph) return;
  const wanted = textures[stageAt(borders, year)];
  if (uNext.value !== wanted && uField.value !== wanted && (uMorph.value as number) === 0) uNext.value = wanted;
  const toward = uField.value === wanted ? 0 : uNext.value === wanted ? 1 : (uMorph.value as number) > 0.5 ? 1 : 0;
  if (uField.value === uNext.value) return;
  const step = delta / 1.6;
  const morph = toward === 1 ? Math.min(1, (uMorph.value as number) + step) : Math.max(0, (uMorph.value as number) - step);
  uMorph.value = morph;
  if (morph === 1) {
    uField.value = uNext.value;
    uMorph.value = 0;
  } else if (morph === 0) {
    uNext.value = uField.value;
  }
}
