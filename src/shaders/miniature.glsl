attribute vec4 aPaint;
attribute vec4 aPivot;
attribute vec4 aMotion;

uniform float uTime;

#define TAU 6.2831853

vec3 spin(vec3 p, vec3 axis, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return p * c + cross(axis, p) * s + axis * dot(axis, p) * (1.0 - c);
}

float instancePhase() {
  return fract(dot(instanceMatrix[3].xyz, vec3(37.7, 91.3, 53.1)));
}

vec3 animate(vec3 p, inout vec3 n, out float life) {
  float kind = floor(aMotion.x + 0.5);
  float phase = aMotion.y / 255.0 + instancePhase();
  float amount = aMotion.z / 255.0;
  vec3 pivot = aPivot.xyz;
  vec3 arm = p - pivot;
  life = 1.0;
  if (kind < 0.5) return p;
  if (kind < 1.5) {
    float angle = sin((uTime * 1.05 + phase) * TAU) * amount;
    n = spin(n, vec3(1.0, 0.0, 0.0), angle);
    return pivot + spin(arm, vec3(1.0, 0.0, 0.0), angle);
  }
  if (kind < 2.5) {
    float angle = uTime * amount * 9.0;
    n = spin(n, vec3(1.0, 0.0, 0.0), angle);
    return pivot + spin(arm, vec3(1.0, 0.0, 0.0), angle);
  }
  if (kind < 3.5) {
    float beat = (uTime * 0.42 + aMotion.y / 255.0) * TAU;
    vec3 q = spin(arm, vec3(0.0, 1.0, 0.0), sin(beat) * amount * sign(arm.x));
    return pivot + spin(q, vec3(0.0, 0.0, 1.0), (cos(beat) * 0.16 + 0.05) * sign(arm.x));
  }
  if (kind < 4.5) {
    float reach = length(arm);
    float wave = sin(uTime * 4.2 + reach * 9.0 + phase * TAU);
    return p + n * wave * amount * reach * 0.28;
  }
  if (kind < 5.5) return p + vec3(0.0, sin((uTime * 0.35 + phase) * TAU) * amount * 0.4, 0.0);
  if (kind < 6.5) {
    vec3 axis = amount > 0.5 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);
    float angle = uTime * (amount > 0.5 ? 26.0 : 0.35);
    n = spin(n, axis, angle);
    return pivot + spin(arm, axis, angle);
  }
  if (kind < 7.5) {
    float flick = 0.82 + 0.26 * sin(uTime * 11.0 + phase * 40.0) + 0.14 * sin(uTime * 17.3 + phase * 71.0);
    return pivot + arm * vec3(1.0, flick, 1.0) + vec3(sin(uTime * 7.0 + phase * 30.0) * arm.y * 0.16, 0.0, 0.0);
  }
  float age = fract(uTime * 0.22 + aMotion.y / 255.0);
  life = 1.0 - age;
  return pivot + arm * (0.35 + age * 1.7) + vec3(age * 0.12, age * (0.3 + amount * 0.4), -age * 0.2);
}
