attribute vec2 aExtra;

uniform vec2 uResolution;
uniform float uRatio;

varying vec3 vPaint;
varying vec3 vNormalView;
varying vec3 vModel;
varying vec3 vSide;
varying vec2 vScreen;
varying vec3 vTraits;
varying float vShade;
varying float vLife;
varying float vSize;
varying float vHull;
varying float vEtch;

vec3 shellNormal(float encoded) {
  float code = floor(encoded + 32768.5);
  float high = floor(code / 256.0);
  vec2 e = vec2(code - high * 256.0, high) / 127.5 - 1.0;
  vec3 v = vec3(e, 1.0 - abs(e.x) - abs(e.y));
  if (v.z < 0.0) v.xy = (1.0 - abs(v.yx)) * vec2(v.x >= 0.0 ? 1.0 : -1.0, v.y >= 0.0 ? 1.0 : -1.0);
  return normalize(v);
}

void main() {
  vec3 n = normal.xyz;
#ifdef INKED
  vHull = float(gl_InstanceID % 2);
  if (vHull > 0.5) n = shellNormal(aExtra.x);
#else
  vHull = 0.0;
#endif
  vec3 p = animate(position.xyz, n, vLife);
  vec4 view = viewMatrix * vec4((instanceMatrix * vec4(p, 1.0)).xyz, 1.0);
  vec4 origin = projectionMatrix * viewMatrix * vec4(instanceMatrix[3].xyz, 1.0);
  float size = length(instanceMatrix[1].xyz);
  vPaint = pow(aPaint.rgb, vec3(2.2));
  vTraits = vec3(aMotion.x, aExtra.y, aPaint.a);
  vEtch = instanceMatrix[2].w;
  vShade = aMotion.w / 255.0;
  vModel = position.xyz;
  vSide = abs(normal.xyz);
  vNormalView = normalize(mat3(viewMatrix) * mat3(instanceMatrix) * n);
  vSize = size * projectionMatrix[1][1] * uResolution.y * 0.5 / max(origin.w, 1e-4);
  view.z -= vHull * size * 0.03;
  gl_Position = projectionMatrix * view;
  vScreen = (gl_Position.xy / gl_Position.w - origin.xy / origin.w) * uResolution * 0.5 / uRatio;
  if (vHull > 0.5) {
    vec2 out2 = vNormalView.xy / max(length(vNormalView.xy), 1e-3);
    gl_Position.xy += out2 * mix(0.8, 1.7, smoothstep(24.0, 90.0, vSize / uRatio)) * uRatio * 2.0 / uResolution * gl_Position.w;
    if (aMotion.x > 6.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  }
  vec4 lifted = projectionMatrix * vec4(view.xyz + vec3(0.0, 0.0, size * 1.6), 1.0);
  gl_Position.z = lifted.z / lifted.w * gl_Position.w;
}
