import { DoubleSide, KeepStencilOp, NotEqualStencilFunc, ReplaceStencilOp, ShaderMaterial, Vector2 } from "three";
import animation from "@/shaders/miniature.glsl";
import bodyFragment from "@/shaders/miniature.frag";
import bodyVertex from "@/shaders/miniature.vert";
import shadowFragment from "@/shaders/miniatureShadow.frag";
import shadowVertex from "@/shaders/miniatureShadow.vert";

export interface MiniatureMaterials {
  readonly clock: { value: number };
  readonly resolution: { readonly value: Vector2 };
  readonly ratio: { value: number };
  readonly inked: ShaderMaterial;
  readonly plain: ShaderMaterial;
  readonly shadow: ShaderMaterial;
}

export function createMiniatureMaterials(): MiniatureMaterials {
  const clock = { value: 0 };
  const resolution = { value: new Vector2(1440, 900) };
  const ratio = { value: 1 };
  const uniforms = { uTime: clock, uResolution: resolution, uRatio: ratio };
  const body = (defines: Record<string, string>) =>
    new ShaderMaterial({ vertexShader: `${animation}\n${bodyVertex}`, fragmentShader: bodyFragment, side: DoubleSide, transparent: true, defines, uniforms });
  const shadow = new ShaderMaterial({
    vertexShader: `${animation}\n${shadowVertex}`,
    fragmentShader: shadowFragment,
    side: DoubleSide,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    stencilWrite: true,
    stencilRef: 1,
    stencilFunc: NotEqualStencilFunc,
    stencilFail: KeepStencilOp,
    stencilZFail: KeepStencilOp,
    stencilZPass: ReplaceStencilOp,
    uniforms,
  });
  return { clock, resolution, ratio, inked: body({ INKED: "" }), plain: body({}), shadow };
}
