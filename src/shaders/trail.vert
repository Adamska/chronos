varying float vProgress;
varying float vEdge;

void main() {
  vProgress = uv.x;
  vec4 world = modelMatrix * vec4(position, 1.0);
  vEdge = clamp(dot(normalize(mat3(modelMatrix) * normal), normalize(cameraPosition - world.xyz)), 0.0, 1.0);
  gl_Position = projectionMatrix * viewMatrix * world;
}
