varying vec3 vPaint;
varying vec3 vNormalView;
varying vec3 vPositionView;
varying float vMetal;
varying float vKind;
varying float vLife;

const vec3 KEY = vec3(-0.52, 0.62, 0.59);

void main() {
  vec3 n = normalize(vNormalView);
  vec3 v = normalize(-vPositionView);
  if (vKind > 6.5 && vKind < 7.5) {
    gl_FragColor = vec4(vPaint * (1.5 + 0.8 * n.z), 0.95);
    #include <colorspace_fragment>
    return;
  }
  if (vKind > 7.5) {
    gl_FragColor = vec4(vPaint * (0.65 + 0.5 * max(dot(n, KEY), 0.0)), vLife * vLife * 0.42 * smoothstep(0.0, 0.5, n.z));
    if (gl_FragColor.a < 0.01) discard;
    #include <colorspace_fragment>
    return;
  }
  if (!gl_FrontFacing) n = -n;
  float key = max(dot(n, KEY), 0.0);
  float wrap = max(dot(n, KEY) * 0.5 + 0.5, 0.0);
  vec3 h = normalize(KEY + v);
  float gloss = mix(18.0, 46.0, vMetal);
  float spec = pow(max(dot(n, h), 0.0), gloss) * mix(0.16, 1.5, vMetal);
  float rim = pow(1.0 - max(dot(n, v), 0.0), 3.0);
  vec3 sky = mix(vec3(0.2, 0.15, 0.1), vec3(0.42, 0.46, 0.5), n.y * 0.5 + 0.5);
  vec3 color = vPaint * (sky + vec3(1.5, 1.34, 1.08) * mix(key, wrap * wrap, 0.35));
  vec3 mirror = mix(vec3(0.12, 0.09, 0.06), vec3(1.2, 1.05, 0.8), smoothstep(-0.2, 0.7, reflect(-v, n).y));
  color = mix(color, vPaint * mirror * 1.7, vMetal * 0.55);
  color += mix(vec3(1.0, 0.93, 0.8), vPaint * 3.0, vMetal) * spec;
  color += vec3(0.95, 0.82, 0.6) * rim * 0.14;
  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
}
