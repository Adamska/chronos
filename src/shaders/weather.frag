uniform vec3 uColor;
uniform vec3 uEdge;
uniform float uStreak;

varying float vAlpha;
varying float vTint;

void main() {
  vec2 at = gl_PointCoord * 2.0 - 1.0;
  float flake = length(at);
  float rain = abs(at.x * 0.94 + at.y * 0.34) * 10.0 + max(0.0, abs(at.y) - 0.6) * 4.0;
  float gust = abs(at.y + at.x * 0.18) * 9.0 + max(0.0, abs(at.x) - 0.55) * 4.0;
  float shape = uStreak > 1.5 ? gust : (uStreak > 0.5 ? rain : flake);
  float core = 1.0 - smoothstep(0.42, 0.62, shape);
  float halo = 1.0 - smoothstep(0.6, 1.0, shape);
  float alpha = max(core * (uStreak > 0.5 ? 0.6 : 0.95), halo * 0.3) * vAlpha;
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(mix(uEdge, uColor * (0.88 + vTint * 0.12), core), alpha);
  #include <colorspace_fragment>
}
