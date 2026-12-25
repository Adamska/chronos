uniform sampler2D uField;
uniform sampler2D uNext;
uniform float uMorph;
uniform float uZero;
uniform float uSpan;
uniform sampler2D uCoast;
uniform vec3 uColor;
uniform float uOpacity;
uniform float uGrowth;
uniform float uDepth;
uniform float uFuzz;
uniform float uPattern;

varying vec2 vField;
varying vec3 vNormalWorld;

#define PI 3.141592653589793

void main() {
  vec3 n = normalize(vNormalWorld);
  vec2 uv = vec2(atan(n.x, n.z) / (2.0 * PI) + 0.5, asin(clamp(n.y, -1.0, 1.0)) / PI + 0.5);
  float coast = (textureLod(uCoast, uv, 0.0).r - 0.5) * 80.0 * 0.04395;
  float raw = (mix(texture2D(uField, vField).r, texture2D(uNext, vField).r, uMorph) - uZero) * uSpan;
  float front = mix(uDepth, 0.0, uGrowth);
  float border = raw - front;
  float pixel = max(fwidth(raw), 1e-4);
  float wander = sin(n.x * 90.0 + n.y * 140.0) * sin(n.z * 110.0 - n.y * 70.0);
  border += wander * 0.12 * (0.4 + uFuzz);
  float inside = smoothstep(-0.5 * pixel, 0.5 * pixel, coast + 0.02) * smoothstep(-0.5 * pixel, 0.5 * pixel, border);
  if (inside * uOpacity < 0.004) discard;

  float reach = border / pixel;
  float shore = coast / pixel;
  float edge = min(reach, shore + 1.5);
  float line = 1.0 - smoothstep(1.1, 2.1, reach);
  float dash = smoothstep(0.42, 0.5, abs(fract((n.x * 38.0 + n.y * 61.0 - n.z * 47.0) * (0.02 / max(pixel, 0.004))) - 0.5) * 2.0);
  line *= mix(1.0, dash, step(0.25, uFuzz));
  float band = exp(-max(edge, 0.0) / 9.0);
  float wash = exp(-max(border, 0.0) * 0.6);
  float granules = fract(sin(dot(floor(n.xy * 700.0 + n.z * 300.0), vec2(12.9898, 78.233))) * 43758.5453);
  float body = 0.24 + 0.2 * wash + 0.3 * band + (granules - 0.5) * 0.05;

  float diagonal = (gl_FragCoord.x + gl_FragCoord.y) / 7.0;
  float hatch = smoothstep(0.32, 0.18, abs(fract(diagonal) - 0.5)) * uPattern;
  body = mix(body, body * 0.55 + hatch * 0.3, uPattern);

  vec3 pigment = mix(vec3(dot(uColor, vec3(0.2126, 0.7152, 0.0722))), uColor, 0.86) * vec3(0.8, 0.7, 0.6);
  vec3 color = mix(pigment, pigment * 0.6, band * 0.6);
  color = mix(color, vec3(0.02, 0.012, 0.007), line * 0.9);
  float alpha = max(body, line * 0.92) * inside * uOpacity;
  float facing = smoothstep(0.02, 0.2, dot(n, normalize(cameraPosition - n)));
  gl_FragColor = vec4(color, alpha * facing);
  #include <colorspace_fragment>
}
