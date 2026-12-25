varying float vLife;

void main() {
  if (vLife < 0.5) discard;
  gl_FragColor = vec4(0.03, 0.02, 0.01, 0.42);
}
