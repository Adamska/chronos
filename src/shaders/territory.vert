varying vec2 vField;
varying vec3 vNormalWorld;

void main() {
  vField = uv;
  vNormalWorld = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
