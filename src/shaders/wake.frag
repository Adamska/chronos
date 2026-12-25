uniform float uTime;

varying vec2 vTrail;
varying float vSea;
varying float vPhase;
varying float vShown;

float speck(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
  float back = -vTrail.y;
  float across = abs(vTrail.x);
  float fade = smoothstep(0.0, 0.25, back) * (1.0 - smoothstep(0.7, 2.4, back));
  float alpha;
  vec3 color;
  if (vSea > 0.5) {
    float soft = fwidth(across) * 1.4;
    float arm = 1.0 - smoothstep(0.012, 0.012 + soft, abs(across - 0.1 - back * 0.2));
    float inner = 1.0 - smoothstep(0.01, 0.01 + soft, abs(across - 0.03 - back * 0.1));
    float broken = smoothstep(-0.35, 0.1, sin(back * 15.0 - uTime * 5.0 + vPhase * 40.0));
    alpha = max(arm, inner * 0.6 * broken) * fade * 0.62;
    color = vec3(0.78, 0.72, 0.56);
  } else {
    vec2 cell = vec2(vTrail.x * 9.0, back * 9.0 - uTime * 1.6);
    vec2 id = floor(cell);
    float seed = speck(id + floor(vPhase * 90.0));
    float grain = 1.0 - smoothstep(0.1, 0.42, length(fract(cell) - 0.5 + (seed - 0.5) * 0.4) / max(seed, 0.2));
    alpha = grain * step(0.45, seed) * fade * (1.0 - smoothstep(0.05, 0.12 + back * 0.16, across)) * 0.4;
    color = vec3(0.16, 0.1, 0.05);
  }
  gl_FragColor = vec4(color, alpha * vShown);
  if (gl_FragColor.a < 0.01) discard;
  #include <colorspace_fragment>
}
