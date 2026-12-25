attribute vec3 aCenter;
attribute vec2 aSize;
attribute vec4 aRect;
attribute vec3 aStyle;

uniform float uHeight;
uniform float uTime;

varying vec2 vUv;
varying float vAlpha;

void main() {
  vec3 east = normalize(cross(vec3(0.0, 1.0, 0.0), aCenter));
  vec3 north = cross(aCenter, east);
  vUv = aRect.xy + uv * aRect.zw;
  float span = distance(cameraPosition, aCenter);
  float pixels = aSize.y * projectionMatrix[1][1] * 0.5 * uHeight / span;
  float boost = clamp(aStyle.x * 1.35 / pixels, 1.0, 1.75);
  pixels *= boost;
  vec2 local = position.xy * aSize * boost;
  vec3 direction = normalize(aCenter + east * tan(local.x) + north * tan(local.y));
  float readable = smoothstep(aStyle.x, aStyle.x * 1.35, pixels) * (1.0 - smoothstep(aStyle.y, aStyle.y * 1.5, pixels));
  float facing = dot(aCenter, normalize(cameraPosition));
  vAlpha = readable * smoothstep(0.3, 0.55, facing) * smoothstep(0.0, 1.0, uTime) * aStyle.z;
  gl_Position = vAlpha < 0.01 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * viewMatrix * vec4(direction * 1.0015, 1.0);
}
