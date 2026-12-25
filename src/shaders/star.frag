varying vec3 vTint;
varying float vGlow;

void main() {
  float radius = length(gl_PointCoord - 0.5) * 2.0;
  float alpha = smoothstep(1.0, 0.15, radius) * vGlow;
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(vTint, alpha);
  #include <colorspace_fragment>
}
