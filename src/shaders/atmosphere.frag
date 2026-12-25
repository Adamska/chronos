uniform vec3 uSunDirection;
uniform vec3 uRayleigh;
uniform float uShellRadius;
uniform float uScaleHeight;

varying vec3 vWorldNormal;
varying vec3 vWorldPosition;

void main() {
  vec3 viewDirection = normalize(vWorldPosition - cameraPosition);
  vec3 closest = vWorldPosition - viewDirection * dot(vWorldPosition, viewDirection);
  float approach = max(length(closest), 1e-5);
  float altitude = max(approach - 1.0, 0.0);
  float ceiling = 1.0 - smoothstep(0.6, 1.0, altitude / (uShellRadius - 1.0));
  float density = (exp(-altitude / uScaleHeight) * 0.62 + exp(-altitude / (uScaleHeight * 0.28)) * 0.5) * ceiling;
  float facing = dot(closest / approach, uSunDirection);
  float illumination = 0.1 + 0.9 * smoothstep(-0.35, 0.5, facing);
  vec3 tint = mix(uRayleigh, vec3(0.86, 0.78, 0.62), exp(-altitude / (uScaleHeight * 0.3)) * 0.55);
  float alpha = clamp(density * illumination * 0.55, 0.0, 1.0);
  gl_FragColor = vec4(tint * alpha, alpha);
  #include <colorspace_fragment>
  gl_FragColor = any(isnan(gl_FragColor)) || any(isinf(gl_FragColor)) ? vec4(0.0) : gl_FragColor;
}
