import { DoubleSide, KeepStencilOp, NotEqualStencilFunc, ReplaceStencilOp, ShaderMaterial } from "three";
import animation from "@/shaders/miniature.glsl";
import bodyFragment from "@/shaders/miniature.frag";
import bodyVertex from "@/shaders/miniature.vert";
import shadowFragment from "@/shaders/miniatureShadow.frag";
import shadowVertex from "@/shaders/miniatureShadow.vert";

export interface MiniatureMaterials {
  readonly clock: { value: number };
  readonly body: ShaderMaterial;
  readonly shadow: ShaderMaterial;
}

export function createMiniatureMaterials(): MiniatureMaterials {
  const clock = { value: 0 };
  const body = new ShaderMaterial({
    vertexShader: `${animation}\n${bodyVertex}`,
    fragmentShader: bodyFragment,
    side: DoubleSide,
    transparent: true,
    uniforms: { uTime: clock },
  });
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
    uniforms: { uTime: clock },
  });
  return { clock, body, shadow };
}
