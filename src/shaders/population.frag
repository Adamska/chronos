uniform sampler2D uFrom;
uniform sampler2D uTo;
uniform sampler2D uCoast;
uniform float uWeight;
uniform float uOpacity;
uniform float uRatio;
uniform vec3 uSunDirection;

varying vec3 vObjectNormal;
varying vec3 vWorldNormal;
varying vec3 vWorldPosition;

#define PI 3.141592653589793

vec3 ramp(float t) {
  vec3 low = vec3(0.62, 0.36, 0.14);
  vec3 mid = vec3(0.45, 0.1, 0.04);
  vec3 high = vec3(0.12, 0.012, 0.012);
  float s = smoothstep(0.2, 0.85, t);
  return s < 0.5 ? mix(low, mid, s / 0.5) : mix(mid, high, (s - 0.5) / 0.5);
}

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float densityAt(vec2 uv) {
  float code = mix(texture2D(uFrom, uv).r, texture2D(uTo, uv).r, uWeight) * 255.0;
  return clamp((code - 1.0) / 254.0, 0.0, 1.0);
}

float stipple(float longitude, float latitude, float cell, float pixel) {
  float row = floor(latitude / cell);
  float middle = (row + 0.5) * cell;
  float shrink = max(cos(radians(middle)), 0.05);
  float shifted = longitude * shrink / cell + hash(vec2(row, 3.7)) * 0.9;
  float column = floor(shifted);
  vec2 jitter = vec2(hash(vec2(column, row)), hash(vec2(row, column + 17.0))) * 0.44 - 0.22;
  vec2 offset = vec2(fract(shifted), fract(latitude / cell)) - 0.5 - jitter;
  float centre = (column + 0.5 + jitter.x - hash(vec2(row, 3.7)) * 0.9) * cell / shrink;
  float amount = densityAt(vec2(centre / 360.0 + 0.5, 0.5 - middle / 180.0));
  float present = step(hash(vec2(column + 41.0, row - 9.0)), smoothstep(0.1, 0.6, amount) * 1.02);
  float radius = 0.17 + 0.2 * smoothstep(0.3, 0.85, amount);
  float soft = pixel / cell;
  return present * (1.0 - smoothstep(radius - soft, radius + soft, length(offset)));
}

void main() {
  vec3 n = normalize(vObjectNormal);
  float latitude = degrees(asin(clamp(n.y, -1.0, 1.0)));
  float longitude = degrees(atan(n.x, n.z));
  vec2 uv = vec2(longitude / 360.0 + 0.5, 0.5 - latitude / 180.0);
  float t = densityAt(uv);
  float pixel = degrees(length(fwidth(n))) * 0.72;
  float level = log2(max(pixel, 1e-5) * uRatio * 6.6);
  float octave = floor(level);
  float blend = smoothstep(0.7, 1.0, level - octave);
  float cell = exp2(octave);
  float dots = mix(stipple(longitude, latitude, cell, pixel), blend > 0.0 ? stipple(longitude, latitude, cell * 2.0, pixel) : 0.0, blend);
  float coast = (textureLod(uCoast, vec2(uv.x, 1.0 - uv.y), 0.0).r - 0.5) * 80.0;
  float land = smoothstep(-1.0, 1.0, coast);
  vec3 viewDirection = normalize(cameraPosition - vWorldPosition);
  float facing = smoothstep(0.0, 0.2, dot(normalize(vWorldNormal), viewDirection));
  float daylight = smoothstep(-0.25, 0.3, dot(n, uSunDirection));
  float wash = smoothstep(0.12, 0.8, t) * 0.7;
  float alpha = max(wash, dots * 0.92) * land;
  if (alpha < 0.004) discard;
  vec3 color = mix(ramp(t), vec3(0.16, 0.022, 0.012), dots * 0.85) * (0.6 + 0.5 * daylight);
  gl_FragColor = vec4(color, alpha * uOpacity * facing);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor = any(isnan(gl_FragColor)) || any(isinf(gl_FragColor)) ? vec4(0.0) : gl_FragColor;
}
