attribute vec3 aCenter;
attribute vec4 aShape;
attribute vec4 aRect;
attribute vec4 aStyle;
attribute float aShow;

uniform float uHeight;

varying vec2 vUv;
varying float vAlpha;

void main() {
  vec3 screenUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 up = normalize(mix(vec3(0.0, 1.0, 0.0), screenUp, smoothstep(0.86, 0.95, abs(aCenter.y))));
  vec3 east = normalize(cross(up, aCenter));
  vec3 north = cross(aCenter, east);
  float c = cos(aShape.z);
  float s = sin(aShape.z);
  vec3 along = east * c + north * s;
  vec3 across = north * c - east * s;
  vUv = aRect.xy + uv * aRect.zw;
  float pixels = aShape.y * projectionMatrix[1][1] * 0.5 * uHeight / distance(cameraPosition, aCenter);
  vec2 local = position.xy * aShape.xy * clamp(pixels, aStyle.x, aStyle.y) / pixels;
  float slope = 2.0 * aShape.w * local.x;
  local = vec2(local.x, aShape.w * local.x * local.x) + local.y * normalize(vec2(-slope, 1.0));
  vec3 direction = (aCenter * cos(local.x) + along * sin(local.x)) * cos(local.y) + across * sin(local.y);
  float facing = dot(aCenter, normalize(cameraPosition));
  vAlpha = aShow * smoothstep(0.3, 0.5, facing) * aStyle.z;
  gl_Position = vAlpha < 0.01 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * viewMatrix * vec4(direction * 1.0015, 1.0);
}
