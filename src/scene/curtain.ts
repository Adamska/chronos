import { freeArea } from "@/scene/framing";

export const curtain = { fraction: 0.5 };
export const curtainUniform = { value: 0 };

export function centreCurtain(): void {
  const width = window.innerWidth;
  const { left, right } = freeArea(width);
  curtain.fraction = (left + (width - left - right) / 2) / width;
}
