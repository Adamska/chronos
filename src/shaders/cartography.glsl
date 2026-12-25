uniform float uRatio;

#define PI 3.141592653589793

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float grain(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

float strokes(float coordinate, float width, float pixel) {
  float d = abs(fract(coordinate) - 0.5);
  return 1.0 - smoothstep(width - pixel, width + pixel, d);
}

float engraving(float coordinate, float perPixel, float width) {
  float level = log2(max(perPixel, 1e-6) * uRatio * 4.2);
  float octave = floor(level);
  float blend = smoothstep(0.35, 0.85, level - octave);
  float scale = exp2(-octave);
  float fine = strokes(coordinate * scale, width, perPixel * scale);
  float coarse = strokes(coordinate * scale * 0.5, width * 0.5, perPixel * scale * 0.5);
  return mix(fine, coarse, blend);
}

const float degreesPerRadian = 57.29578;

float meridian(float degrees, float every, float perPixel) {
  float d = abs(fract(degrees / every - 0.5) - 0.5) * every;
  return 1.0 - smoothstep(0.35 * perPixel, 1.25 * perPixel, d);
}

float screen(vec2 p, float perPixel, float tone) {
  float octave = floor(log2(max(perPixel, 1e-6) * uRatio * 4.6));
  vec2 cell = fract(mat2(0.707, 0.707, -0.707, 0.707) * p * exp2(-octave)) - 0.5;
  float soft = perPixel * exp2(-octave);
  return 1.0 - smoothstep(tone * 0.62 - soft, tone * 0.62 + soft, length(cell));
}

float star(float angle, float radius, float points, float tip, float notch) {
  float half_ = PI / points;
  float a = abs(mod(angle + half_, 2.0 * half_) - half_);
  vec2 p = radius * vec2(cos(a), sin(a));
  vec2 from = vec2(tip, 0.0);
  vec2 edge = notch * vec2(cos(half_), sin(half_)) - from;
  return ((p.y - from.y) * edge.x - (p.x - from.x) * edge.y) / length(edge);
}

vec4 windRose(vec3 n, vec3 center, float pixel) {
  float c = dot(n, center);
  if (c < 0.74) return vec4(0.0);
  vec3 east = normalize(vec3(center.z, 0.0, -center.x));
  vec2 p = vec2(dot(n, east), dot(n, cross(center, east)));
  float r = length(p);
  float a = atan(p.y, p.x);
  float spoke = abs(fract(a / PI * 16.0 - 0.5) - 0.5) * PI / 16.0 * r;
  float rhumb = (1.0 - smoothstep(0.3 * pixel, 1.2 * pixel, spoke)) * smoothstep(0.115, 0.15, r) * (1.0 - smoothstep(0.3, 0.66, r)) * 0.3;
  if (r > 0.13) return vec4(vec3(1.0), rhumb);
  float minor = star(a + PI / 8.0, r, 8.0, 0.062, 0.022);
  float diagonal = star(a + PI / 4.0, r, 4.0, 0.082, 0.026);
  float major = star(a, r, 4.0, 0.108, 0.024);
  float field = max(major, max(diagonal, minor));
  float turned = major > 0.0 ? a : diagonal > 0.0 ? a + PI / 4.0 : a + PI / 8.0;
  float every = major > 0.0 || diagonal > 0.0 ? PI / 2.0 : PI / 4.0;
  float side = step(0.5, fract(turned / every));
  float body = smoothstep(0.0, pixel, field);
  float ringed = 1.0 - smoothstep(0.4 * pixel, 1.3 * pixel, min(abs(r - 0.07), abs(r - 0.076)));
  float north = 1.0 - smoothstep(0.0, pixel, abs(p.x) * 1.6 + abs(p.y - 0.118) - 0.008);
  return vec4(vec3(mix(1.0, 0.16, side * body)), max(max(body * 0.95, ringed * 0.6), north));
}

float valley(vec2 degrees, vec2 center, vec2 reach) {
  return 1.0 - smoothstep(0.75, 1.0, length((degrees - center) / reach));
}

float floodplain(vec2 degrees) {
  return max(valley(degrees, vec2(211.6, 117.0), vec2(3.6, 7.6)), max(valley(degrees, vec2(224.6, 123.4), vec2(5.2, 4.2)), valley(degrees, vec2(249.6, 118.6), vec2(4.6, 6.4))));
}
