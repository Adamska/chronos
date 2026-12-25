#define MAX_ARCS 64
#define SPREAD 2.3

attribute vec3 aSide;
attribute vec3 aAlong;
attribute vec3 aStyle;
attribute vec3 aColor;

uniform float uPresence[MAX_ARCS];
uniform float uSelected;
uniform float uScale;

varying float vAlong;
varying float vLength;
varying float vLane;
varying float vWidth;
varying float vSolid;
varying float vMeasured;
varying float vFlown;
varying float vPresence;
varying float vSelected;
varying float vFacing;
varying vec3 vColor;
varying vec3 vNormalWorld;

void main() {
  int arcIndex = int(aStyle.x + 0.5);
  vPresence = uPresence[arcIndex];
  vSelected = abs(aStyle.x - uSelected) < 0.5 ? 1.0 : 0.0;
  vAlong = aAlong.x;
  vLength = aAlong.y;
  vWidth = aStyle.y * uScale * (1.0 + vSelected * 0.3);
  vLane = aAlong.z * vWidth * SPREAD;
  vSolid = aStyle.z > 2.5 ? 0.0 : min(aStyle.z, 1.0);
  vMeasured = aStyle.z > 1.5 && aStyle.z < 2.5 ? 1.0 : 0.0;
  vFlown = step(2.5, aStyle.z);
  vColor = aColor;
  vec3 normal = normalize(position);
  vNormalWorld = normal;
  float horizon = 1.0 / length(cameraPosition);
  vFacing = smoothstep(horizon, horizon + 0.08, dot(normal, normalize(cameraPosition)));
  vec3 world = position + aSide * vWidth * SPREAD;
  gl_Position = vPresence * vFacing < 0.002 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * modelViewMatrix * vec4(world, 1.0);
}
