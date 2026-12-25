attribute vec4 aSeed;

uniform vec3 uCentre;
uniform vec3 uEast;
uniform vec3 uNorth;
uniform float uReach;
uniform float uTime;
uniform float uPresence;
uniform float uPixel;
uniform float uFall;
uniform float uWind;
uniform float uSize;

varying float vAlpha;
varying float vTint;

void main() {
  float cycle = fract(aSeed.z - uTime * uFall * (0.7 + aSeed.w * 0.6));
  float gust = uTime * uWind * (0.7 + aSeed.w * 0.6);
  vec2 spot = vec2(fract(aSeed.x + gust) * 2.0 - 1.0, aSeed.y * 2.0 - 1.0);
  spot += 0.05 * vec2(sin(uTime * 0.9 + aSeed.w * 40.0), cos(uTime * 0.7 + aSeed.z * 40.0));
  float rim = length(spot);
  vec3 ground = normalize(uCentre + (uEast * spot.x + uNorth * spot.y) * uReach);
  vec3 place = ground * (1.003 + cycle * uReach * 0.55);
  vec4 view = modelViewMatrix * vec4(place, 1.0);
  float facing = smoothstep(0.02, 0.2, dot(ground, normalize(cameraPosition - place)));
  vAlpha = (1.0 - smoothstep(0.55, 1.0, rim)) * smoothstep(0.0, 0.12, cycle) * (1.0 - smoothstep(0.8, 1.0, cycle)) * facing * uPresence;
  vTint = aSeed.w;
  gl_Position = vAlpha < 0.004 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * view;
  gl_PointSize = uSize * uPixel * (0.6 + aSeed.w * 0.8);
}
