uniform float uReach;
varying vec2 vSpot;
varying vec3 vWorld;

void main() {
  vSpot = position.xy;
  vec4 world = modelMatrix * vec4(position.xy * uReach, 1.0, 1.0);
  world.xyz = normalize(world.xyz) * 1.0016;
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}
