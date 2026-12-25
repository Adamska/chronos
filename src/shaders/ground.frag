uniform sampler2D uAtlas;
uniform float uOpacity;

varying vec2 vUv;
varying float vAlpha;

void main() {
  vec4 ink = texture2D(uAtlas, vUv);
  gl_FragColor = vec4(ink.rgb, ink.a * vAlpha * uOpacity);
  if (gl_FragColor.a < 0.004) discard;
  #include <colorspace_fragment>
}
