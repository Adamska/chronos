import { DoubleSide, DynamicDrawUsage, InstancedMesh, type Matrix4, PlaneGeometry, ShaderMaterial } from "three";
import wakeFragment from "@/shaders/wake.frag";
import wakeVertex from "@/shaders/wake.vert";

const CAPACITY = 96;
const LENGTH = 2.4;

export interface Wakes {
  readonly mesh: InstancedMesh;
  readonly reset: () => void;
  readonly add: (matrix: Matrix4, water: number, shown: number) => void;
  readonly flush: () => void;
  readonly dispose: () => void;
}

export function createWakes(clock: { value: number }): Wakes {
  const geometry = new PlaneGeometry(1.4, LENGTH).rotateX(-Math.PI / 2).translate(0, 0, -LENGTH / 2);
  const material = new ShaderMaterial({ vertexShader: wakeVertex, fragmentShader: wakeFragment, uniforms: { uTime: clock }, transparent: true, depthTest: false, depthWrite: false, side: DoubleSide });
  const mesh = new InstancedMesh(geometry, material, CAPACITY);
  mesh.instanceMatrix.setUsage(DynamicDrawUsage);
  mesh.count = 0;
  mesh.renderOrder = 7;
  mesh.frustumCulled = false;
  mesh.raycast = () => undefined;
  return {
    mesh,
    reset: () => {
      mesh.count = 0;
    },
    add: (matrix, water, shown) => {
      if (mesh.count >= CAPACITY) return;
      const base = mesh.count * 16;
      mesh.instanceMatrix.array.set(matrix.elements, base);
      mesh.instanceMatrix.array[base + 3] = water;
      mesh.instanceMatrix.array[base + 7] = shown;
      mesh.count += 1;
    },
    flush: () => {
      if (mesh.count > 0) mesh.instanceMatrix.needsUpdate = true;
    },
    dispose: () => {
      geometry.dispose();
      material.dispose();
      mesh.dispose();
    },
  };
}
