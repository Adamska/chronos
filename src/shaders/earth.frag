uniform vec3 uSunDirection;
uniform sampler2D uSurface;
uniform sampler2D uFields;
uniform sampler2D uRelief;
uniform float uReveal;
uniform vec3 uDeep;
uniform vec3 uShelf;
uniform vec3 uFoam;
uniform vec3 uInk;
uniform vec3 uRiver;
uniform vec3 uHaze;

varying vec3 vObjectNormal;
varying vec3 vWorldNormal;
varying vec3 vWorldPosition;

#define PI 3.141592653589793

vec3 gradeLand(vec3 source) {
  float luminance = dot(source, vec3(0.2126, 0.7152, 0.0722));
  vec3 tone = mix(vec3(luminance), source, 1.12);
  tone *= vec3(1.0, 0.95, 0.84);
  return tone * mix(0.3, 0.5, smoothstep(0.1, 0.9, luminance));
}

void main() {
  vec3 n = normalize(vObjectNormal);
  float latitude = asin(clamp(n.y, -1.0, 1.0));
  vec2 uv = vec2(atan(n.x, n.z) / (2.0 * PI) + 0.5, latitude / PI + 0.5);
  float seam = fract(uv.x + 0.5);
  vec2 dx = vec2(dFdx(uv.x), dFdx(uv.y));
  vec2 dy = vec2(dFdy(uv.x), dFdy(uv.y));
  if (abs(dFdx(seam)) < abs(dx.x)) dx.x = dFdx(seam);
  if (abs(dFdy(seam)) < abs(dy.x)) dy.x = dFdy(seam);

  vec3 surface = textureGrad(uSurface, uv, dx, dy).rgb;
  vec2 fields = textureGrad(uFields, uv, dx * 0.45, dy * 0.45).rg;
  float texel = max(length(vec2(length(dx), length(dy))) * 8192.0, 1e-4);
  float coast = (fields.r - 0.5) * 80.0;
  float river = (fields.g - 0.5) * 28.0;
  float land = smoothstep(-0.7, 0.7, coast / texel);

  float code = texture2D(uRelief, vec2(uv.x, 1.0 - uv.y)).r * 255.0;
  float depth = clamp((127.0 - code) / 127.0, 0.0, 1.0);
  float offshore = clamp(-coast / 40.0, 0.0, 1.0);
  vec3 ocean = mix(uShelf, uDeep, smoothstep(0.05, 0.85, max(depth, offshore * 0.35)));
  float grain = dot(surface, vec3(0.33)) - 0.25;
  ocean *= 1.0 + clamp(grain, -0.2, 0.2) * 0.9;
  ocean += uFoam * exp(-offshore * 7.0) * 0.2;
  float ripple = abs(fract(-coast / 7.0) - 0.5) * 7.0;
  float ripples = 1.0 - smoothstep(0.35 * texel, 1.1 * texel, 3.5 - ripple);
  float rippleFade = smoothstep(2.4, 0.9, texel) * step(coast, -3.0) * pow(1.0 - clamp(-coast / 26.0, 0.0, 1.0), 1.5);
  ocean += uFoam * ripples * rippleFade * 0.16;

  vec3 ground = gradeLand(surface);
  float riverWidth = smoothstep(-0.9, 0.6, river / texel) * smoothstep(5.5, 2.2, texel);
  ground = mix(ground, uRiver, riverWidth * 0.8);

  vec3 color = mix(ocean, ground, land);
  float shoreline = 1.0 - smoothstep(0.5, 1.5, abs(coast) / texel);
  color = mix(color, uInk, shoreline * mix(0.5, 0.2, smoothstep(1.0, 4.0, texel)));

  vec3 worldNormal = normalize(vWorldNormal);
  vec3 viewDirection = normalize(cameraPosition - vWorldPosition);
  float light = dot(worldNormal, uSunDirection);
  color *= mix(0.3, 1.08, smoothstep(-0.35, 0.75, light));

  vec3 halfVector = normalize(uSunDirection + viewDirection);
  color += uFoam * pow(max(dot(worldNormal, halfVector), 0.0), 60.0) * (1.0 - land) * 0.12;

  float facing = clamp(dot(worldNormal, viewDirection), 0.0, 1.0);
  float limb = 1.0 - facing;
  color = mix(color, uHaze * (0.35 + 0.65 * smoothstep(-0.3, 0.5, light)), limb * limb * limb * 0.72);

  if (uReveal < 0.999) {
    float reach = acos(clamp(dot(worldNormal, normalize(cameraPosition)), -1.0, 1.0)) / PI;
    float front = uReveal * 1.45 - reach;
    float trace = 1.0 - smoothstep(0.35, 1.2, abs(coast) / texel);
    vec3 sketch = uDeep * 0.35 + uFoam * trace * 0.75;
    color = mix(sketch * smoothstep(0.0, 0.2, front), color, smoothstep(0.32, 0.75, front));
  }
  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
  gl_FragColor = any(isnan(gl_FragColor)) || any(isinf(gl_FragColor)) ? vec4(0.0, 0.0, 0.0, 1.0) : gl_FragColor;
}
