uniform float uRatio;

varying vec3 vPaint;
varying vec3 vNormalView;
varying vec3 vModel;
varying vec3 vSide;
varying vec2 vScreen;
varying vec3 vTraits;
varying float vShade;
varying float vLife;
varying float vSize;
varying float vHull;
varying float vEtch;

const vec3 KEY = vec3(-0.52, 0.62, 0.59);
const vec3 VELLUM = vec3(0.79, 0.68, 0.45);
const vec3 INK = vec3(0.021, 0.0125, 0.007);

float rough(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  vec4 h = fract(sin(vec4(dot(i, vec2(127.1, 311.7)), dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7)), dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7)), dot(i + vec2(1.0), vec2(127.1, 311.7)))) * 43758.5453);
  return mix(mix(h.x, h.y, f.x), mix(h.z, h.w, f.x), f.y);
}

float stroke(float coordinate, float every, float width) {
  float d = abs(fract(coordinate / every) - 0.5) * every;
  float soft = 0.75 / uRatio;
  return (1.0 - smoothstep(width - soft, width + soft, d)) * step(0.02, width);
}

float grooves(float coordinate, float density, float width) {
  float d = (0.5 - abs(fract(coordinate * density) - 0.5)) / max(fwidth(coordinate * density), 1e-4);
  return 1.0 - smoothstep(width, width + 1.0, d);
}

float texturing(float stuff, float across, float size) {
  float density = exp2(floor(log2(max(size / 7.0, 1.0))));
  float y = vModel.y;
  if (stuff < 1.5) return grooves(mix(y, across, step(0.6, vSide.y)) + across * 0.04, density * 1.1, 0.35) * 0.55;
  if (stuff < 2.5) {
    if (vSide.y > 0.75) return 0.0;
    float course = grooves(y, density, 0.3);
    float shift = step(0.5, fract(y * density * 0.5)) * 0.5;
    float row = floor(y * density);
    float joint = grooves(across + shift / (density * 0.6), density * 0.6, 0.25) * step(0.35, fract(sin(row * 12.9 + floor(across * density * 0.6) * 7.7) * 437.5));
    return max(course * 0.7, joint * 0.5);
  }
  if (stuff < 3.5) return max(grooves(y, density * 1.4, 0.4) * 0.6, grooves(across, density * 1.4, 0.2) * 0.3);
  if (stuff < 4.5) return grooves(across + sin(y * 9.0) * 0.05, density * 0.45, 0.4) * 0.35;
  return smoothstep(0.6, 0.72, rough(vec2(across, y) * density * 1.6)) * 0.55;
}

void main() {
  vec3 n = normalize(vNormalView);
  float size = vSize / uRatio;
  if (vEtch < 0.6 && rough(vScreen * 0.22 + vModel.xy * 5.0) * 0.8 + rough(vScreen * 0.9) * 0.2 > vEtch * 1.7) discard;
  float washed = smoothstep(0.4, 0.88, vEtch);
  if (vTraits.x > 6.5 && vTraits.x < 7.5) {
    gl_FragColor = vec4(vPaint * (1.35 + 0.7 * n.z), 0.95);
    #include <colorspace_fragment>
    return;
  }
  if (vTraits.x > 7.5) {
    float curl = stroke(length(vScreen) + n.x * 3.0, 4.0, 0.35);
    gl_FragColor = vec4(mix(vPaint * (0.65 + 0.5 * max(dot(n, KEY), 0.0)), INK, curl * 0.5), washed * vLife * vLife * 0.46 * smoothstep(0.0, 0.5, n.z));
    if (gl_FragColor.a < 0.01) discard;
    #include <colorspace_fragment>
    return;
  }
  if (vHull > 0.5) {
    if (gl_FrontFacing) discard;
    gl_FragColor = vec4(INK, 1.0);
    #include <colorspace_fragment>
    return;
  }
  if (!gl_FrontFacing) n = -n;
  float lit = dot(n, KEY) * 0.5 + 0.5;
  float tone = lit * mix(0.42, 1.0, vShade);
  float pool = rough(vScreen * 0.11 + vModel.xz * 3.0) * 0.6 + rough(vScreen * 0.35) * 0.4;
  float wash = smoothstep(0.14, 0.86, tone + (pool - 0.5) * 0.16);
  vec3 color = vPaint * mix(vec3(0.3, 0.255, 0.25), vec3(1.42, 1.32, 1.12), wash);
  color = mix(color, vec3(0.86, 0.78, 0.6), smoothstep(0.78, 0.97, tone) * 0.24);

  float detail = smoothstep(16.0, 46.0, size);
  float shadow = clamp((0.56 - tone) / 0.42, 0.0, 1.0);
  float hatch = stroke(vScreen.x + vScreen.y * 0.9 + n.x * 3.0, 3.6, shadow * 1.25);
  float cross = stroke(vScreen.x * 0.8 - vScreen.y + n.y * 3.0, 3.6, clamp(shadow * 1.8 - 0.9, 0.0, 1.0));
  float ink = max(hatch * 0.78, cross * 0.7) * detail;
  if (vTraits.y > 0.5) ink = max(ink, texturing(vTraits.y, vSide.x > vSide.z ? vModel.z : vModel.x, vSize / uRatio) * smoothstep(26.0, 60.0, size));
  float rim = 1.0 - abs(n.z);
  ink = max(ink, smoothstep(0.72, 0.95, rim) * mix(0.75, 0.35, detail));
  color = mix(color, INK, ink * 0.82);

  color = mix(mix(VELLUM * (0.75 + 0.3 * tone), INK, ink * 0.9), color, washed);
  float gleam = pow(max(dot(n, normalize(KEY + vec3(0.0, 0.0, 1.0))), 0.0), 22.0) * vTraits.z;
  color += vec3(1.0, 0.86, 0.55) * smoothstep(0.35, 0.75, gleam) * 0.55 * washed;
  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
}
