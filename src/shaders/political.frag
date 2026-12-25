uniform sampler2D uBorders;
uniform sampler2D uPrevious;
uniform sampler2D uCoast;
uniform float uMix;
uniform float uOpacity;
uniform float uClip;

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
  vec4 polity = mix(textureGrad(uPrevious, uv, dx, dy), textureGrad(uBorders, uv, dx, dy), smoothstep(0.0, 1.0, uMix));
  vec2 coastUv = vec2(uv.x, 1.0 - uv.y);
  float coast = (textureGrad(uCoast, coastUv, vec2(dx.x, -dx.y), vec2(dy.x, -dy.y)).r - 0.5) * 80.0;
  float texel = max(length(vec2(length(dx), length(dy))) * 8192.0, 1e-4);
  float land = mix(1.0, smoothstep(-0.7, 0.7, coast / texel), uClip);
  float facing = smoothstep(0.0, 0.22, dot(normalize(vWorldNormal), normalize(cameraPosition - vWorldPosition)));
  float alpha = polity.a * uOpacity * facing * land;
  if (alpha < 0.004) discard;
  gl_FragColor = vec4(polity.rgb, alpha);
  gl_FragColor.rgb = pow(max(gl_FragColor.rgb, vec3(0.0)), vec3(2.2));
  float tone = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  gl_FragColor.rgb = mix(vec3(tone), gl_FragColor.rgb, 0.86) * vec3(0.94, 0.87, 0.78);
  #include <colorspace_fragment>
}
