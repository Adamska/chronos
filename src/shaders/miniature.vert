varying vec3 vPaint;
varying vec3 vNormalView;
varying vec3 vPositionView;
varying float vMetal;
varying float vKind;
varying float vLife;

void main() {
  vec3 n = normal.xyz;
  vec3 p = animate(position.xyz, n, vLife);
  vec4 view = viewMatrix * instanceMatrix * vec4(p, 1.0);
  float size = length(instanceMatrix[1].xyz);
  vPaint = pow(aPaint.rgb, vec3(2.2));
  vMetal = aPaint.a;
  vKind = aMotion.x;
  vNormalView = normalize(mat3(viewMatrix) * mat3(instanceMatrix) * n);
  vPositionView = view.xyz;
  gl_Position = projectionMatrix * view;
  vec4 lifted = projectionMatrix * vec4(view.xyz + vec3(0.0, 0.0, size * 1.6), 1.0);
  gl_Position.z = lifted.z / lifted.w * gl_Position.w;
}
