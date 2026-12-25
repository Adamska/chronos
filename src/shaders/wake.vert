varying vec2 vTrail;
varying float vSea;
varying float vPhase;
varying float vShown;

void main() {
  vTrail = position.xz;
  vSea = instanceMatrix[0].w;
  vShown = instanceMatrix[1].w;
  vPhase = fract(dot(instanceMatrix[3].xyz, vec3(3.7, 9.3, 5.1)));
  gl_Position = projectionMatrix * viewMatrix * vec4((instanceMatrix * vec4(position, 1.0)).xyz, 1.0);
}
