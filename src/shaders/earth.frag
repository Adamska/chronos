uniform vec3 uSunDirection;
uniform sampler2D uSurface;
uniform sampler2D uFields;
uniform sampler2D uRelief;
uniform float uReveal;
uniform float uTime;
uniform vec3 uDeep;
uniform vec3 uShelf;
uniform vec3 uFoam;
uniform vec3 uInk;
uniform vec3 uRiver;
uniform vec3 uHaze;
uniform vec3 uVellum;
uniform vec3 uVerdure;
uniform vec3 uEra;
uniform float uDots;
uniform vec4 uRipple;

varying vec3 vObjectNormal;
varying vec3 vWorldNormal;
varying vec3 vWorldPosition;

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
  float pen = clamp(length(vec2(dFdx(coast), dFdy(coast))), texel * 0.3, texel);
  float land = smoothstep(-0.7, 0.7, coast / pen);

  float code = texture2D(uRelief, vec2(uv.x, 1.0 - uv.y)).r * 255.0;
  float depth = clamp((127.0 - code) / 127.0, 0.0, 1.0);
  float offshore = clamp(-coast / 40.0, 0.0, 1.0);
  vec2 degrees = vec2(uv.x * 360.0, uv.y * 180.0);
  float degreePixel = max(length(vec2(length(dx), length(dy))) * 180.0, 1e-5);
  float paper = grain(degrees * 2.3) * 0.5 + grain(degrees * 9.0) * 0.3 + grain(degrees * 31.0) * 0.2 * smoothstep(0.06, 0.015, degreePixel);

  vec3 ocean = mix(uShelf, uDeep, smoothstep(0.02, 0.7, max(depth, offshore * 0.3)));
  ocean *= 0.86 + paper * 0.28;
  float waterline = engraving(-coast * 0.5 + 0.35, texel * 0.5 * 1.15, 0.03 + 0.05 * exp(coast * 0.2));
  float reachPixels = -coast / (texel * uRatio);
  ocean += uFoam * waterline * exp(-reachPixels / 19.0) * step(coast, -0.6) * smoothstep(5.0, 2.2, texel * uRatio) * 0.3;
  ocean += uFoam * exp(-offshore * 9.0) * 0.045;
  float close = smoothstep(0.085, 0.03, degreePixel * uRatio);
  if (close > 0.0 && land < 0.99) {
    float sway = grain(vec2(degrees.x * 0.9 + uTime * 0.02, degrees.y * 0.7)) + 0.35 * sin(degrees.x * 5.0 + degrees.y * 2.0 + uTime * 0.25);
    float crest = engraving(degrees.y * 4.0 + sway * 0.8, degreePixel * 4.0 * 2.4, 0.07);
    float broken = smoothstep(0.5, 0.68, grain(vec2(degrees.x * 3.0 - uTime * 0.05, degrees.y * 11.0)) * 0.6 + grain(degrees * 0.8 + uTime * 0.01) * 0.4);
    ocean += uFoam * crest * broken * close * 0.13 * smoothstep(8.0, 30.0, reachPixels);
  }
  float ring = max(dot(n.xz, n.xz), 0.002);
  float lonPixel = degreesPerRadian * length(n.z * vec2(dFdx(n.x), dFdy(n.x)) - n.x * vec2(dFdx(n.z), dFdy(n.z))) / ring;
  float latPixel = max(fwidth(degrees.y), 1e-5);
  float lattice = max(meridian(degrees.x, 15.0, max(lonPixel, 1e-5)) * smoothstep(0.02, 0.16, ring), meridian(degrees.y, 15.0, latPixel));
  ocean += uFoam * lattice * 0.06;

  float chart = smoothstep(0.055, 0.1, degreePixel * uRatio) * (1.0 - land) * smoothstep(1.0, 9.0, -coast);
  if (chart > 0.0) {
    float radian = degreePixel / degreesPerRadian;
    vec4 rose = windRose(n, vec3(-0.5284, 0.2419, 0.8138), radian);
    rose = max(rose, windRose(n, vec3(-0.5225, 0.0349, -0.8519), radian));
    rose = max(rose, windRose(n, vec3(0.7702, -0.5736, 0.2787), radian));
    ocean = mix(ocean, uFoam * 0.62 * rose.r, rose.a * chart * 0.62);
  }

  float luminance = dot(surface, vec3(0.2126, 0.7152, 0.0722));
  float broad = dot(textureLod(uSurface, uv, 4.5 + log2(max(texel, 1.0)) * 0.6).rgb, vec3(0.2126, 0.7152, 0.0722));
  float shade = clamp((broad - luminance) * 4.6, -0.8, 1.0);
  vec3 pigment = surface / max(luminance, 0.05);
  float verdure = smoothstep(0.0, 0.32, surface.g - surface.r + 0.05);
  vec3 vellum = mix(uVellum, uVerdure, verdure * 0.75) * mix(vec3(1.0), pigment, 0.16);
  float sheen = max(surface.r, max(surface.g, surface.b)) - min(surface.r, min(surface.g, surface.b));
  float snow = smoothstep(0.42, 0.72, broad) * smoothstep(0.2, 0.07, sheen) * smoothstep(0.42, 0.95, abs(latitude));
  vellum = mix(vellum, vec3(0.8, 0.79, 0.74), snow * 0.75) * uEra;
  vellum *= mix(0.74, 1.08, smoothstep(0.12, 0.85, broad)) * (0.9 + paper * 0.2);
  float near = smoothstep(0.12, 0.035, degreePixel * uRatio);
  float dark = clamp(shade * (1.0 + near * 1.3) + near * (paper - 0.5) * 0.12, 0.0, 1.0);
  float form = textureLod(uSurface, uv, max(1.5, log2(max(texel, 1.0)) + 1.0)).g;
  float run = (degrees.x * cos(latitude) * 0.8 + degrees.y * 1.5) * 6.0 + (form - broad) * 5.0;
  float hatch = engraving(run, degreePixel * 6.0 * 1.45, 0.03 + dark * 0.36);
  float weave = engraving((degrees.x * cos(latitude) * 1.5 - degrees.y * 0.7) * 6.0 - (form - broad) * 5.0, degreePixel * 6.0 * 1.45, dark * 0.3);
  vec3 ground = vellum * (1.0 - shade * mix(0.42, 0.16, near));
  ground *= 1.0 + clamp(-shade, 0.0, 1.0) * 0.16;
  float bitten = max(hatch * smoothstep(0.06, 0.24, dark), weave * smoothstep(0.42, 0.75, dark) * 0.8);
  if (uDots > 0.001) bitten = mix(bitten, screen(degrees * vec2(cos(latitude), 1.0) * 6.0, degreePixel * 6.0, sqrt(dark)) * step(0.02, dark), uDots);
  ground = mix(ground, uInk * 1.5, bitten * 0.7 * smoothstep(0.17, 0.07, degreePixel * uRatio));
  float plain = floodplain(degrees);
  float riverWidth = smoothstep(-0.9 - plain * 1.3, 0.5 - plain * 0.9, river / texel) * smoothstep(5.0, 2.0, texel);
  ground = mix(ground, ground * vec3(0.56, 0.7, 0.42), plain * smoothstep(-12.0, -3.0, river + (paper - 0.5) * 5.0) * (1.0 - verdure) * 0.85);
  ground = mix(ground, uRiver, riverWidth * mix(0.72, 0.95, plain));
  ground *= mix(0.8, 1.0, smoothstep(0.0, 9.0, coast));

  vec3 color = mix(ocean, ground, land);
  float shoreline = 1.0 - smoothstep(0.7, 1.7, abs(coast) / pen);
  color = mix(color, uInk, shoreline * mix(0.85, 0.35, smoothstep(1.0, 4.0, texel)));

  if (uRipple.w < 0.999) {
    float away = acos(clamp(dot(n, uRipple.xyz), -1.0, 1.0));
    float viewed = degreePixel / degreesPerRadian;
    float front = uRipple.w * (2.0 - uRipple.w) * 130.0 * viewed * uRatio;
    float ripples = 0.0;
    for (int i = 0; i < 3; i++) ripples += (1.0 - smoothstep(0.5 * viewed * uRatio, 1.7 * viewed * uRatio, abs(away - front * (1.0 - float(i) * 0.24)))) * (1.0 - float(i) * 0.3);
    color = mix(color, mix(uFoam, uInk, land), clamp(ripples, 0.0, 1.0) * (1.0 - uRipple.w) * (1.0 - uRipple.w) * 0.8);
  }

  vec3 worldNormal = normalize(vWorldNormal);
  vec3 viewDirection = normalize(cameraPosition - vWorldPosition);
  float light = dot(worldNormal, uSunDirection);
  color *= mix(vec3(0.17, 0.18, 0.22), vec3(1.1, 1.05, 0.98), smoothstep(-0.25, 0.85, light));

  vec3 halfVector = normalize(uSunDirection + viewDirection);
  color += mix(vec3(0.34, 0.56, 0.6), uFoam, land) * pow(max(dot(worldNormal, halfVector), 0.0), 26.0) * mix(0.085, 0.035, land);

  float facing = clamp(dot(worldNormal, viewDirection), 0.0, 1.0);
  float limb = 1.0 - facing;
  color = mix(color, uHaze * (0.35 + 0.65 * smoothstep(-0.3, 0.5, light)), pow(limb, 4.0) * 0.5);

  if (uReveal < 0.999) {
    float reach = acos(clamp(dot(worldNormal, normalize(cameraPosition)), -1.0, 1.0)) / PI;
    vec2 turned = mat2(0.8, 0.6, -0.6, 0.8) * degrees;
    float wander = (grain(degrees * 0.05) + grain(turned * 0.13) * 0.6 + grain(turned.yx * 0.5) * 0.3 + grain(degrees * 2.3) * 0.12 - 1.0) * 0.17;
    float lines = uReveal * 2.6 - reach - wander;
    float wash = uReveal * 1.62 - 0.78 - reach * 0.62 - wander;
    float trace = 1.0 - smoothstep(0.3, 1.25, abs(coast) / pen);
    float relief = smoothstep(14.0, 38.0, coast) * smoothstep(0.1, 0.42, clamp(shade, 0.0, 1.0));
    vec3 sketch = uDeep * mix(0.28, 0.5, land * smoothstep(0.0, 0.5, lines)) + uFoam * trace * 0.72;
    sketch += uFoam * lattice * 0.1 * (1.0 - land * 0.5);
    sketch += uFoam * riverWidth * land * 0.42 * smoothstep(0.1, 0.3, lines);
    sketch += uFoam * relief * 0.26 * smoothstep(0.35, 0.8, lines);
    sketch += uFoam * waterline * exp(-reachPixels / 19.0) * step(coast, -0.6) * 0.3 * smoothstep(0.2, 0.6, lines);
    sketch *= 0.45 + 0.55 * facing;
    float laid = smoothstep(0.0, 0.16, wash);
    color = mix(sketch, color, laid);
    color += vec3(0.95, 0.68, 0.32) * smoothstep(0.0, 0.07, wash) * (1.0 - smoothstep(0.07, 0.2, wash)) * 0.26 * facing;
  }
  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
  gl_FragColor = any(isnan(gl_FragColor)) || any(isinf(gl_FragColor)) ? vec4(0.0, 0.0, 0.0, 1.0) : gl_FragColor;
}
