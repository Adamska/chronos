attribute float aMagnitude;
attribute vec3 aTint;

uniform float uPixelRatio;
uniform float uTime;

varying vec3 vTint;
varying float vGlow;

void main() {
  float power = clamp((5.9 - aMagnitude) / 6.6, 0.0, 1.0);
  float twinkle = 1.0 + 0.18 * sin(uTime * (0.7 + fract(position.x * 91.7)) + position.y * 200.0);
  vTint = aTint;
  vGlow = (0.34 + 0.66 * power * power) * twinkle;
  gl_PointSize = (1.7 + 5.2 * power * power) * uPixelRatio;
  vec4 clip = projectionMatrix * vec4(mat3(viewMatrix) * position * 50.0, 1.0);
  gl_Position = clip.xyww;
}
