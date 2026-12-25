uniform sampler2D uGlyphs;
uniform float uRows;
uniform vec3 uPaper;
uniform vec3 uInk;
uniform vec3 uBrass;

varying vec2 vPoint;
varying vec3 vColor;
varying float vGlyph;
varying float vRadius;
varying vec4 vState;
varying float vFacing;

void main() {
  if (vState.w < 0.0) discard;
  float d = length(vPoint);
  float aa = fwidth(d);
  float focus = vState.y;
  float disc = 1.0 - smoothstep(vRadius - aa, vRadius, d);
  float ring = mix(0.0, 1.25, focus);
  float inner = 1.0 - smoothstep(vRadius - ring - aa, vRadius - ring, d);
  float halo = (1.0 - smoothstep(vRadius, vRadius + 1.4 + aa, d)) * 0.75;
  float shadow = exp(-max(length(vPoint + vec2(0.0, 1.5)) - vRadius, 0.0) * 0.36) * 0.42 * focus;

  float glyphIndex = floor(vGlyph + 0.5);
  vec2 cell = vec2(mod(glyphIndex, 4.0), floor(glyphIndex / 4.0));
  vec2 local = vPoint / max(vRadius * 0.8, 0.01);
  vec2 uv = (cell + vec2(local.x, -local.y) * 0.5 + 0.5) / vec2(4.0, uRows);
  float field = texture2D(uGlyphs, vec2(uv.x, 1.0 - uv.y)).r - 0.5;
  float inside = step(max(abs(local.x), abs(local.y)), 0.98);
  float glyph = smoothstep(-0.5, 0.5, field / max(fwidth(field), 1e-4)) * inside * focus;

  float relief = dot(vPoint / max(vRadius, 0.01), vec2(-0.5, 0.62));
  vec3 brass = uBrass * (1.0 + relief * 0.55);
  float groove = (1.0 - smoothstep(0.4, 0.4 + aa, abs(d - vRadius + 3.1))) * focus;
  vec3 fill = mix(uPaper, vColor * (0.9 + relief * 0.32), focus);
  fill = mix(fill, brass, groove * 0.5);
  vec3 color = mix(brass, fill, inner);
  color = mix(color, uPaper, glyph * inner);
  float alpha = max(disc, max(halo, shadow));
  color = mix(uInk, color, disc);

  float wave = vState.w;
  float waveRadius = mix(vRadius, vRadius * 2.5, wave);
  float pulse = (1.0 - smoothstep(0.6, 0.6 + 2.0 * aa, abs(d - waveRadius))) * (1.0 - wave) * step(0.001, wave) * focus;
  float select = (1.0 - smoothstep(0.7, 0.7 + 1.5 * aa, abs(d - vRadius - 4.5))) * vState.z;
  float rings = max(pulse, select) * (1.0 - disc);
  color = mix(color, uBrass, rings);
  alpha = max(alpha, rings);

  if (focus < 0.99) {
    vec2 q = vec2(vPoint.x + vPoint.y, vPoint.x - vPoint.y) * 0.7071;
    vec2 arm = abs(q);
    float stroke = min(max(arm.x - 4.6, arm.y - 0.75), max(arm.y - 4.6, arm.x - 0.75));
    float cross = 1.0 - smoothstep(0.0, aa, stroke);
    float paper = (1.0 - smoothstep(0.0, 1.8 + aa, stroke)) * 0.75;
    color = mix(mix(uPaper, uInk, cross), color, focus);
    alpha = mix(max(cross, paper), alpha, focus);
  }

  gl_FragColor = vec4(color, alpha * vFacing * min(1.0, vState.x * 1.5));
  if (gl_FragColor.a < 0.004) discard;
  #include <colorspace_fragment>
}
