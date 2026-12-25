varying float vLife;
varying float vEtch;

void main() {
  vec3 n = normal.xyz;
  vEtch = instanceMatrix[2].w;
  vec3 p = animate(position.xyz, n, vLife);
  if (aMotion.x > 6.5) vLife = 0.0;
  vec3 origin = instanceMatrix[3].xyz;
  vec3 up = normalize(instanceMatrix[1].xyz);
  vec3 world = (instanceMatrix * vec4(p, 1.0)).xyz;
  vec3 light = normalize((vec4(-0.62, 0.5, 0.6, 0.0) * viewMatrix).xyz);
  float height = max(dot(world - origin, up), 0.0);
  world -= light * height / max(dot(light, up), 0.35);
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}
