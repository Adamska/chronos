uniform sampler2D uClouds;
uniform float uDrift;
uniform float uStrength;
uniform vec3 uMist;
uniform vec3 uShade;

varying vec3 vWorldNormal;
varying vec3 vWorldPosition;

const float PI = 3.14159265;

float cover(vec3 normal, float shift) {
  vec2 uv = vec2(atan(normal.x, normal.z) / (2.0 * PI) + 0.5 + shift, asin(clamp(normal.y, -1.0, 1.0)) / PI + 0.5);
  return textureLod(uClouds, uv, 0.0).r;
}

void main() {
  vec3 normal = normalize(vWorldNormal);
  float facing = dot(normal, normalize(cameraPosition - vWorldPosition));
  float mist = cover(normal, uDrift);
  float shade = cover(normalize(normal + vec3(0.012, 0.016, 0.0)), uDrift);
  float rim = smoothstep(0.02, 0.4, facing);
  float veil = shade * (1.0 - mist) * 0.45;
  float alpha = (mist * 0.8 + veil) * uStrength * rim;
  if (alpha < 0.004) discard;
  gl_FragColor = vec4(mix(uShade, uMist, mist / max(mist + veil, 1e-3)), alpha);
  #include <colorspace_fragment>
}
