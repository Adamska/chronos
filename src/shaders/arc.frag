#define SPREAD 2.3

uniform float uTime;
uniform vec3 uPaper;

varying float vAlong;
varying float vLength;
varying float vLane;
varying float vWidth;
varying float vSolid;
varying float vMeasured;
varying float vPresence;
varying float vSelected;
varying float vFacing;
varying vec3 vColor;

void main() {
  float headLength = min(vWidth * mix(4.6, 4.2, vSolid), vLength * 0.35);
  float front = vLength * smoothstep(0.0, 0.96, vPresence);
  float fromTip = front - vAlong;
  float progress = clamp(vAlong / max(front, 1e-5), 0.0, 1.0);
  float body = vWidth * mix(1.0, mix(0.26, 1.0, max(vMeasured, smoothstep(0.0, 0.85, progress))), vSolid);
  float head = vWidth * SPREAD * 0.92 * clamp(fromTip / headLength, 0.0, 1.0);
  float lane = abs(vLane);
  float shaft = fromTip > headLength * 0.82 ? body - lane : -1.0;
  float arrow = fromTip < headLength ? head - lane : -1.0;

  float pixel = max(fwidth(vLane), 1e-6);
  float period = vWidth * 6.0;
  float dash = abs(fract((vAlong - uTime * 0.006) / period) - 0.5) * period - period * 0.17;
  shaft = mix(min(shaft, dash), shaft, vSolid);

  float edge = max(shaft, arrow);
  float inside = smoothstep(-0.6 * pixel, 0.6 * pixel, edge);
  float casing = smoothstep(-2.0 * pixel, -0.4 * pixel, edge);
  if (casing < 0.004) discard;

  float rim = 1.0 - smoothstep(0.6 * pixel, 1.8 * pixel, edge);
  float chevron = fract((vAlong - uTime * 0.02) / (vWidth * 9.0) + lane / (vWidth * 9.0));
  float march = smoothstep(0.0, 0.08, chevron) * (1.0 - smoothstep(0.08, 0.34, chevron)) * vSolid * (1.0 - vMeasured);
  vec3 color = mix(vColor, vColor * 0.62, rim * vSolid);
  color = mix(color, uPaper, march * 0.16 + vSelected * 0.12);
  color = mix(uPaper, color, inside);
  float fade = mix(smoothstep(0.0, vWidth * 5.0, vAlong), smoothstep(0.0, vLength * mix(0.16, 0.01, vMeasured), vAlong), vSolid);
  float alpha = mix(casing * 0.34, 0.9, inside) * fade * vFacing * smoothstep(0.0, 0.12, vPresence);
  gl_FragColor = vec4(color, alpha);
  #include <colorspace_fragment>
}
