uniform float uTime;

varying float vProgress;
varying float vLength;
varying float vPresence;
varying float vSelected;
varying float vEdge;
varying vec3 vColor;

void main() {
  if (vPresence < 0.002) discard;
  float reveal = 1.0 - smoothstep(vPresence * 1.05 - 0.05, vPresence * 1.05, vProgress);
  float endFade = smoothstep(0.0, 0.02, vProgress) * smoothstep(1.0, 0.98, vProgress);
  float travel = fract(vProgress * vLength * 6.0 - uTime * (0.35 + vSelected * 0.3));
  float gleam = smoothstep(0.75, 0.97, travel) * smoothstep(1.0, 0.985, travel);
  float core = smoothstep(0.35, 0.8, vEdge);
  vec3 casing = vColor * 0.28;
  vec3 color = mix(casing, vColor * (1.0 + vSelected * 0.5), core);
  color = mix(color, vec3(1.0, 0.94, 0.8), gleam * 0.75 * core);
  float alpha = min(1.0, vPresence * 1.4) * reveal * endFade * mix(0.75, 0.96, core);
  gl_FragColor = vec4(color, alpha);
  #include <colorspace_fragment>
}
