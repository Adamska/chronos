#define SPREAD 2.3
#define GILT vec3(0.93, 0.72, 0.36)
#define BRICK vec3(0.36, 0.055, 0.03)
#define NIGHT vec3(0.02, 0.05, 0.075)

uniform float uTime;
uniform vec3 uPaper;
uniform sampler2D uCoast;

varying float vAlong;
varying float vLength;
varying float vLane;
varying float vWidth;
varying float vSolid;
varying float vMeasured;
varying float vFlown;
varying float vPresence;
varying float vSelected;
varying float vFacing;
varying vec3 vColor;
varying vec3 vNormalWorld;
#define PI 3.141592653589793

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
  vec3 n = normalize(vNormalWorld);
  float coast = textureLod(uCoast, vec2(atan(n.x, n.z) / (2.0 * PI) + 0.5, asin(clamp(n.y, -1.0, 1.0)) / PI + 0.5), 0.0).r;
  float ashore = step(0.5, coast) * (1.0 - vFlown);
  float period = vWidth * 6.0;
  float phase = vAlong - uTime * 0.006;
  float dash = abs(fract(phase / period) - 0.5) * period - period * 0.17;
  float beat = vWidth * 3.4;
  float dot = vWidth * 0.95 - length(vec2((fract(phase / beat) - 0.5) * beat, vLane));
  float line = mix(min(shaft, dash), min(shaft, vWidth * 0.62 - lane), ashore);
  line = mix(line, min(shaft, dot), vFlown);
  shaft = mix(line, shaft, vSolid);

  float edge = max(shaft, arrow);
  float inside = smoothstep(-0.6 * pixel, 0.6 * pixel, edge);
  float casing = smoothstep(-2.0 * pixel, -0.4 * pixel, edge);
  if (casing < 0.004) discard;

  float rim = 1.0 - smoothstep(0.6 * pixel, 1.8 * pixel, edge);
  float chevron = fract((vAlong - uTime * 0.02) / (vWidth * 9.0) + lane / (vWidth * 9.0));
  float march = smoothstep(0.0, 0.08, chevron) * (1.0 - smoothstep(0.08, 0.34, chevron)) * vSolid * (1.0 - vMeasured);
  float inked = max(vSolid, vFlown);
  vec3 stroke = mix(mix(GILT, BRICK, ashore), vColor, inked);
  vec3 casingTone = mix(mix(NIGHT, uPaper, ashore), uPaper, inked);
  vec3 color = mix(stroke, stroke * 0.62, rim * vSolid);
  color = mix(color, uPaper, march * 0.16 + vSelected * 0.12);
  color = mix(casingTone, color, inside);
  float fade = mix(smoothstep(0.0, vWidth * 5.0, vAlong), smoothstep(0.0, vLength * mix(0.16, 0.01, vMeasured), vAlong), vSolid);
  float alpha = mix(casing * mix(0.62, 0.34, inked), mix(0.96, 0.9, inked), inside) * fade * vFacing * smoothstep(0.0, 0.12, vPresence);
  gl_FragColor = vec4(color, alpha);
  #include <colorspace_fragment>
}
