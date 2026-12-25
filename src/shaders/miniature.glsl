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

vec3 stir(vec3 p, inout vec3 n, out float life) {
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
  if (kind > 8.5) {
    float beat = fract(uTime * 0.7 + phase);
    float angle = -(smoothstep(0.0, 0.45, beat) - smoothstep(0.45, 0.62, beat) * 1.35 + smoothstep(0.62, 1.0, beat) * 0.35) * amount * 1.6;
    n = spin(n, vec3(1.0, 0.0, 0.0), angle);
    return pivot + spin(arm, vec3(1.0, 0.0, 0.0), angle);
  }
  float age = fract(uTime * 0.22 + aMotion.y / 255.0);
  life = 1.0 - age;
  return pivot + arm * (0.35 + age * 1.7) + vec3(age * 0.12, age * (0.3 + amount * 0.4), -age * 0.2);
}

float ease(float from, float to, float value) {
  return smoothstep(0.0, 1.0, clamp((value - from) / (to - from), 0.0, 1.0));
}

vec3 perform(vec3 p, inout vec3 n) {
  float age = instanceMatrix[0].w;
  float rise = instanceMatrix[1].w;
  float held = step(rise, -0.5);
  float code = floor(aPivot.w * 32767.0 + 0.5);
  float role = floor(code / 1000.0);
  float delay = (code - role * 1000.0) / 999.0;
  vec3 base = vec3(aPivot.x, 0.0, aPivot.z);
  if (role > 0.5 && role < 1.5) {
    p.z += (ease(0.0, 3.2, age) - 1.0) * 0.4 + sin(age * 2.6 + delay * 20.0) * 0.012 * step(3.0, age) + ease(9.5, 13.0, age) * 0.12;
  } else if (role > 1.5 && role < 2.5) {
    p.z += (1.0 - ease(0.0, 3.2, age)) * 0.4;
    float fall = ease(7.0 + delay * 5.0, 7.7 + delay * 5.0, age) * 1.45;
    n = spin(n, vec3(1.0, 0.0, 0.0), fall);
    p = base + spin(p - base, vec3(1.0, 0.0, 0.0), fall);
    p.y = max(p.y, 0.01);
  } else if (role > 2.5 && role < 3.5) {
    float run = ease(9.0 + delay * 2.0, 13.0 + delay * 2.0, age);
    p.z += (1.0 - ease(0.0, 3.2, age)) * 0.4 + run * 0.5;
    p = mix(p, vec3(base.x, 0.0, base.z + 0.9), ease(0.75, 1.0, run));
  } else if (role > 3.5 && role < 4.5) {
    p.z += (ease(0.5 + delay * 2.0, 6.0 + delay * 2.0, age) - 1.0) * 0.32 + ease(9.0 + delay * 2.0, 13.0, age) * mix(0.16, -0.4, held);
  } else if (role > 4.5 && role < 5.5) {
    float down = ease(6.0 + delay * 4.0, 7.2 + delay * 4.0, age) * (1.0 - held);
    p.y *= 1.0 - down * 0.8;
    p.xz += down * 0.05 * sin(p.yx * 40.0);
  } else if (role > 5.5 && role < 6.5) {
    p.y *= 1.0 - ease(8.5 + delay, 9.2 + delay, age) * (1.0 - held);
  } else if (role > 6.5 && role < 7.5) {
    p.y *= ease(9.4 + delay, 10.4 + delay, age) * (1.0 - held);
  } else if (role > 7.5 && role < 8.5) {
    p.y *= step(3.0, rise) * (1.0 - ease(rise, rise + 1.4, age));
  } else if (role > 9.5 && role < 10.5) {
    float list = ease(5.0 + delay * 3.0, 13.0 + delay * 3.0, age);
    p.z += (1.0 - ease(0.0, 3.2, age)) * 0.25;
    p = vec3(p.x, 0.0, p.z) + spin(vec3(0.0, p.y, 0.0), vec3(0.0, 0.0, 1.0), list * 0.75);
    p.y = max(p.y - ease(9.0 + delay * 3.0, 18.0 + delay * 3.0, age) * 1.4, 0.0);
  }
  if (rise > 0.0) p.y = min(p.y, ease(0.0, rise, age) * 1.08);
  return p;
}

vec3 animate(vec3 p, inout vec3 n, out float life) {
  return perform(stir(p, n, life), n);
}
