uniform sampler2D uField;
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
  float raw = (texture2D(uField, vField).r - 0.25) * 12.0;
  float front = mix(uDepth, 0.0, uGrowth);
  float border = raw - front;
  float pixel = max(fwidth(raw), 1e-4);
  float wander = sin(n.x * 90.0 + n.y * 140.0) * sin(n.z * 110.0 - n.y * 70.0);
  float blur = uFuzz * (1.0 + 0.6 * wander);
  float inside = smoothstep(-0.5 * pixel, 0.5 * pixel, coast + 0.02) * smoothstep(-0.5 * pixel, 0.5 * pixel + blur, border);
  if (inside * uOpacity < 0.004) discard;

  float line = 1.0 - smoothstep(0.7 * pixel, 1.7 * pixel, border);
  float wash = exp(-max(border, 0.0) * 0.85);
  float body = 0.3 + 0.36 * wash;

  float diagonal = (gl_FragCoord.x + gl_FragCoord.y) / 7.0;
  float hatch = smoothstep(0.32, 0.18, abs(fract(diagonal) - 0.5)) * uPattern;
  body = mix(body, body * 0.55 + hatch * 0.3, uPattern);

  vec3 pigment = mix(vec3(dot(uColor, vec3(0.2126, 0.7152, 0.0722))), uColor, 0.82) * vec3(0.78, 0.7, 0.6);
  vec3 color = mix(pigment, pigment * 0.66, wash * 0.5);
  color = mix(color, pigment * 0.22, line * 0.85);
  float alpha = max(body, line * 0.95 * (1.0 - min(1.0, uFuzz * 2.0))) * inside * uOpacity;
  float facing = smoothstep(0.02, 0.2, dot(n, normalize(cameraPosition - n)));
  gl_FragColor = vec4(color, alpha * facing);
  #include <colorspace_fragment>
}
