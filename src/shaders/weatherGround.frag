uniform vec3 uVeil;
uniform float uDepth;
uniform float uPresence;
varying vec2 vSpot;
varying vec3 vWorld;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float soft(vec2 p) {
  vec2 cell = floor(p);
  vec2 part = fract(p);
  part = part * part * (3.0 - 2.0 * part);
  return mix(mix(hash(cell), hash(cell + vec2(1.0, 0.0)), part.x), mix(hash(cell + vec2(0.0, 1.0)), hash(cell + 1.0), part.x), part.y);
}

void main() {
  float rough = soft(vSpot * 5.0) * 0.6 + soft(vSpot * 13.0) * 0.4;
  float cover = 1.0 - smoothstep(0.25, 0.95, length(vSpot) + (rough - 0.5) * 0.7);
  float facing = smoothstep(0.02, 0.2, dot(normalize(vWorld), normalize(cameraPosition - vWorld)));
  float alpha = cover * (0.55 + rough * 0.45) * uDepth * uPresence * facing;
  if (alpha < 0.004) discard;
  gl_FragColor = vec4(uVeil, alpha);
  #include <colorspace_fragment>
}
