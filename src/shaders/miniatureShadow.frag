uniform float uRatio;

varying float vLife;
varying float vEtch;

void main() {
  if (vLife < 0.5) discard;
  float line = abs(fract((gl_FragCoord.x - gl_FragCoord.y) / (3.4 * uRatio)) - 0.5) * 2.0;
  gl_FragColor = vec4(0.03, 0.018, 0.01, vEtch * mix(0.24, 0.52, smoothstep(0.35, 0.65, line)));
}
