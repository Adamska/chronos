uniform sampler2D uMap;
uniform sampler2D uCoast;
uniform float uOpacity;
uniform float uTrace;

varying vec3 vObjectNormal;
varying vec3 vWorldNormal;
varying vec3 vWorldPosition;

#define PI 3.141592653589793

void main() {
  vec3 n = normalize(vObjectNormal);
  vec2 uv = vec2(atan(n.x, n.z) / (2.0 * PI) + 0.5, 0.5 - asin(clamp(n.y, -1.0, 1.0)) / PI);
  vec2 dx = dFdx(uv);
  vec2 dy = dFdy(uv);
  float seam = fract(uv.x + 0.5);
  if (abs(dFdx(seam)) < abs(dx.x)) dx.x = dFdx(seam);
  if (abs(dFdy(seam)) < abs(dy.x)) dy.x = dFdy(seam);
  vec4 sheet = textureGrad(uMap, uv, dx, dy);
  vec3 ink = sheet.rgb / max(sheet.a, 0.001);
  float grey = dot(ink, vec3(0.2126, 0.7152, 0.0722));
  ink = mix(vec3(grey), ink, 0.82) * vec3(0.98, 0.93, 0.84);
  float coast = (textureGrad(uCoast, vec2(uv.x, 1.0 - uv.y), vec2(dx.x, -dx.y), vec2(dy.x, -dy.y)).r - 0.5) * 80.0;
  float texel = max(length(vec2(length(dx), length(dy))) * 8192.0, 1e-4);
  float line = 1.0 - smoothstep(0.35, 1.05, abs(coast) / texel);
  ink = mix(ink, vec3(0.42, 0.06, 0.03), line * uTrace);
  float facing = dot(normalize(vWorldNormal), normalize(cameraPosition - vWorldPosition));
  float alpha = sheet.a * uOpacity * smoothstep(0.0, 0.2, facing);
  if (alpha < 0.004) discard;
  gl_FragColor = vec4(ink * mix(0.62, 1.0, smoothstep(0.0, 0.75, facing)), alpha);
}
