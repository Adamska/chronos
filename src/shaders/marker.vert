attribute vec3 aAnchor;
attribute vec3 aColor;
attribute float aGlyph;
attribute float aRadius;
attribute vec4 aState;

uniform vec2 uViewport;
uniform float uPixelRatio;

varying vec2 vPoint;
varying vec3 vColor;
varying float vGlyph;
varying float vRadius;
varying vec4 vState;
varying float vFacing;

void main() {
  float facing = dot(normalize(aAnchor), normalize(cameraPosition));
  float horizon = 1.0 / length(cameraPosition);
  vFacing = smoothstep(horizon, horizon + 0.06, facing);
  float grown = mix(3.4, aRadius, aState.y) * (1.0 + aState.z * 0.18);
  vRadius = grown * aState.x;
  vColor = aColor;
  vGlyph = aGlyph;
  vState = aState;
  float extent = aRadius * 2.6 + 6.0;
  vPoint = position.xy * 2.0 * extent;
  vec4 clip = projectionMatrix * viewMatrix * vec4(aAnchor, 1.0);
  clip.xy += vPoint * uPixelRatio / uViewport * 2.0 * clip.w;
  gl_Position = vFacing * aState.x < 0.01 ? vec4(2.0, 2.0, 2.0, 1.0) : clip;
}
