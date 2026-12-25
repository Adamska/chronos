uniform vec3 uColor;
uniform vec3 uPaper;
uniform float uDrawn;
uniform float uLength;

varying float vProgress;
varying float vEdge;

void main() {
  if (vProgress > uDrawn) discard;
  float core = smoothstep(0.4, 0.75, vEdge);
  float dash = smoothstep(0.62, 0.55, fract(vProgress * uLength * 42.0));
  float head = smoothstep(uDrawn - 0.05, uDrawn, vProgress) * step(uDrawn, 1.0);
  vec3 color = mix(uPaper, uColor, core * max(dash, head));
  gl_FragColor = vec4(mix(color, uPaper, head * 0.6), 0.95);
  #include <colorspace_fragment>
}
