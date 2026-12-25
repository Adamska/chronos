uniform vec3 uGold;
uniform float uStrength;

void main() {
  gl_FragColor = vec4(uGold, uStrength);
  #include <colorspace_fragment>
}
