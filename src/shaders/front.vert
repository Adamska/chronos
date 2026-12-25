#define SPREAD 5.0

attribute vec3 aSide;
attribute vec2 aLane;

uniform float uScale;

varying vec2 vLane;
varying float vWidth;
varying float vFacing;

void main() {
  vWidth = 0.0021 * uScale;
  vLane = vec2(aLane.x, aLane.y * vWidth * SPREAD);
  float horizon = 1.0 / length(cameraPosition);
  vFacing = smoothstep(horizon, horizon + 0.08, dot(normalize(position), normalize(cameraPosition)));
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position + aSide * aLane.y * vWidth * SPREAD, 1.0);
}
