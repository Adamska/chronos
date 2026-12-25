void main() {
  vec4 clip = projectionMatrix * vec4(mat3(viewMatrix) * position * 50.0, 1.0);
  gl_Position = clip.xyww;
}
