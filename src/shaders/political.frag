uniform sampler2D uBorders;
uniform sampler2D uPrevious;
uniform sampler2D uCoast;
uniform float uMix;
uniform float uOpacity;
uniform float uCurtain;
uniform float uSide;

varying vec3 vObjectNormal;
varying vec3 vWorldNormal;
varying vec3 vWorldPosition;

#define PI 3.141592653589793

float hash(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.1, 0.17, 0.13));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float blot(vec3 p) {
  vec3 cell = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash(cell), hash(cell + vec3(1.0, 0.0, 0.0)), f.x), mix(hash(cell + vec3(0.0, 1.0, 0.0)), hash(cell + vec3(1.0, 1.0, 0.0)), f.x), f.y),
    mix(mix(hash(cell + vec3(0.0, 0.0, 1.0)), hash(cell + vec3(1.0, 0.0, 1.0)), f.x), mix(hash(cell + vec3(0.0, 1.0, 1.0)), hash(cell + vec3(1.0)), f.x), f.y),
    f.z);
}

void main() {
  if (uSide * (gl_FragCoord.x - uCurtain) < 0.0) discard;
  vec3 n = normalize(vObjectNormal);
  vec2 uv = vec2(atan(n.x, n.z) / (2.0 * PI) + 0.5, 0.5 - asin(clamp(n.y, -1.0, 1.0)) / PI);
  vec2 dx = dFdx(uv);
  vec2 dy = dFdy(uv);
  float seam = fract(uv.x + 0.5);
  if (abs(dFdx(seam)) < abs(dx.x)) dx.x = dFdx(seam);
  if (abs(dFdy(seam)) < abs(dy.x)) dy.x = dFdy(seam);
  vec4 polity = textureGrad(uBorders, uv, dx, dy);
  float wet = 0.0;
  if (uMix < 1.0) {
    vec4 before = textureGrad(uPrevious, uv, dx, dy);
    float changed = smoothstep(0.015, 0.14, distance(before.rgb * before.a, polity.rgb * polity.a) + abs(before.a - polity.a));
    float late = (blot(n * 26.0) * 0.65 + blot(n * 90.0) * 0.35) * 0.72;
    float soaked = smoothstep(late, late + 0.28, uMix);
    polity = mix(before, polity, soaked);
    wet = changed * soaked * (1.0 - soaked) * 4.0;
  }
  vec2 coastUv = vec2(uv.x, 1.0 - uv.y);
  float coast = (textureGrad(uCoast, coastUv, vec2(dx.x, -dx.y), vec2(dy.x, -dy.y)).r - 0.5) * 80.0;
  float texel = max(length(vec2(length(dx), length(dy))) * 8192.0, 1e-4);
  float land = smoothstep(-0.7, 0.7, coast / texel);
  float facing = smoothstep(0.0, 0.22, dot(normalize(vWorldNormal), normalize(cameraPosition - vWorldPosition)));
  float alpha = min(1.0, polity.a + wet * 0.3) * uOpacity * facing * land;
  if (alpha < 0.004) discard;
  vec3 color = mix(polity.rgb, vec3(0.17, 0.1, 0.06), wet * 0.45);
  color = pow(max(color, vec3(0.0)), vec3(2.2));
  float tone = dot(color, vec3(0.2126, 0.7152, 0.0722));
  gl_FragColor = vec4(mix(vec3(tone), color, 0.86) * vec3(0.94, 0.87, 0.78), alpha);
  #include <colorspace_fragment>
}
