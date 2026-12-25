uniform vec3 uInk;
uniform vec3 uPaper;
uniform vec3 uEmber;
uniform float uPresence;
uniform float uTime;
uniform float uStir;

varying vec2 vLane;
varying float vWidth;
varying float vFacing;

float noise(float x) {
  float cell = floor(x);
  float blend = fract(x);
  float a = fract(sin(cell * 91.7) * 4375.5);
  float b = fract(sin((cell + 1.0) * 91.7) * 4375.5);
  return mix(a, b, blend * blend * (3.0 - 2.0 * blend));
}

void main() {
  float lane = vLane.y;
  float pixel = max(fwidth(lane), 1e-6);
  float period = vWidth * 7.0;
  float tooth = 1.0 - abs(fract(vLane.x / period) - 0.5) * 2.0;
  float upper = vWidth * (0.55 + 2.6 * smoothstep(0.35, 0.95, tooth));
  float body = min(upper - lane, lane + vWidth * 0.55);
  float inside = smoothstep(-0.6 * pixel, 0.6 * pixel, body);
  float casing = smoothstep(-2.4 * pixel, -0.4 * pixel, body);
  float flicker = noise(vLane.x * 260.0 + uTime * 1.7) * noise(vLane.x * 90.0 - uTime * 0.9);
  float glow = exp(-abs(lane) / (vWidth * 1.7)) * (0.28 + 0.9 * flicker + uStir * 0.6);
  vec3 color = mix(uEmber, mix(uPaper, uInk, inside), casing);
  float alpha = max(casing * mix(0.5, 0.95, inside), glow * 0.55) * uPresence * vFacing;
  if (alpha < 0.004) discard;
  gl_FragColor = vec4(color, alpha);
  #include <colorspace_fragment>
}
