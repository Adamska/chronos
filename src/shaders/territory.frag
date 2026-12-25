uniform sampler2D uField;
uniform sampler2D uCoast;
uniform vec3 uColor;
uniform vec3 uPaper;
uniform float uOpacity;
uniform float uGrowth;
uniform float uDepth;
uniform float uPattern;

varying vec2 vField;
varying vec3 vNormalWorld;

#define PI 3.141592653589793

void main() {
  vec3 n = normalize(vNormalWorld);
  vec2 uv = vec2(atan(n.x, n.z) / (2.0 * PI) + 0.5, asin(clamp(n.y, -1.0, 1.0)) / PI + 0.5);
  float coast = (textureLod(uCoast, uv, 0.0).r - 0.5) * 80.0 * 0.04395;
  float raw = (texture2D(uField, vField).r - 0.25) * 12.0;
  float front = mix(uDepth, 0.0, uGrowth);
  float border = raw - front;
  float edge = min(border, coast + 0.02);
  float pixel = max(fwidth(raw), 1e-4);
  float inside = smoothstep(-0.5 * pixel, 0.5 * pixel, edge);
  if (inside * uOpacity < 0.004) discard;

  float line = 1.0 - smoothstep(1.1 * pixel, 2.1 * pixel, border);
  float wash = exp(-max(border, 0.0) * 0.85);
  float body = 0.24 + 0.4 * wash;

  float diagonal = (gl_FragCoord.x + gl_FragCoord.y) / 7.0;
  float hatch = smoothstep(0.32, 0.18, abs(fract(diagonal) - 0.5)) * uPattern;
  body = mix(body, body * 0.55 + hatch * 0.3, uPattern);

  vec3 color = mix(uColor, uColor * 0.62, wash * 0.35);
  color = mix(color, uPaper, line * 0.72);
  float alpha = max(body, line * 0.95) * inside * uOpacity;
  float facing = smoothstep(0.02, 0.2, dot(n, normalize(cameraPosition - n)));
  gl_FragColor = vec4(color, alpha * facing);
  #include <colorspace_fragment>
}
