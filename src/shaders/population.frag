uniform sampler2D uFrom;
uniform sampler2D uTo;
uniform sampler2D uCoast;
uniform float uWeight;
uniform float uOpacity;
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

void main() {
  vec3 n = normalize(vObjectNormal);
  vec2 uv = vec2(atan(n.x, n.z) / (2.0 * PI) + 0.5, 0.5 - asin(clamp(n.y, -1.0, 1.0)) / PI);
  float from = texture2D(uFrom, uv).r;
  float to = texture2D(uTo, uv).r;
  float code = mix(from, to, uWeight) * 255.0;
  if (code < 0.5) discard;
  float t = clamp((code - 1.0) / 254.0, 0.0, 1.0);
  float coast = (textureLod(uCoast, vec2(uv.x, 1.0 - uv.y), 0.0).r - 0.5) * 80.0;
  float visible = smoothstep(0.08, 0.35, t) * smoothstep(-1.0, 1.0, coast);
  vec3 viewDirection = normalize(cameraPosition - vWorldPosition);
  float facing = smoothstep(0.0, 0.2, dot(normalize(vWorldNormal), viewDirection));
  float daylight = smoothstep(-0.25, 0.3, dot(n, uSunDirection));
  vec3 color = ramp(t) * (0.6 + 0.5 * daylight);
  gl_FragColor = vec4(color, visible * (0.3 + 0.62 * smoothstep(0.15, 0.8, t)) * uOpacity * facing);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor = any(isnan(gl_FragColor)) || any(isinf(gl_FragColor)) ? vec4(0.0) : gl_FragColor;
}
