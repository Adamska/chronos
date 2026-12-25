import type { LonLat } from "@/types/chronicle";

export interface SignatureShot {
  readonly arcs?: readonly string[];
  readonly path?: readonly LonLat[];
  readonly altitude: number;
  readonly tilt: number;
  readonly seconds: number;
}

export const SIGNATURE_SHOTS: Readonly<Record<string, SignatureShot>> = {
  "rome-step-hannibal": { arcs: ["rome-arc-hannibal-alps", "rome-arc-hannibal-italy"], altitude: 0.44, tilt: 40, seconds: 11 },
  "egypt-step-river": { path: [[33, 19.5], [31, 18.5], [30.6, 20], [32.8, 23.5], [32.7, 26], [31, 28.5], [31.2, 30.6]], altitude: 0.42, tilt: 36, seconds: 11 },
  "sail-step-strait": { arcs: ["sail-arc-magellan"], altitude: 1.25, tilt: 14, seconds: 14 },
  "greek-step-east": { arcs: ["greek-arc-alex-east", "greek-arc-alex-india"], altitude: 0.5, tilt: 40, seconds: 11 },
  "mongol-step-kalka": { arcs: ["mongol-arc-caspian"], altitude: 0.5, tilt: 40, seconds: 11 },
  "napo-step-russia": { arcs: ["napo-arc-russia-advance"], altitude: 0.46, tilt: 42, seconds: 10 },
  "silk-step-polo": { arcs: ["silk-arc-marco-polo"], altitude: 0.62, tilt: 38, seconds: 13 },
  "pacific-step-hawaii": { arcs: ["pacific-arc-hawaii"], altitude: 0.62, tilt: 38, seconds: 10 },
  "cold-step-gagarin": { path: [[63.3, 46], [105, 60], [160, 52], [-172, 15], [-140, -25], [-92, -54], [-40, -50], [-5, -15], [20, 12], [38, 35], [46, 51.3]], altitude: 1.35, tilt: 6, seconds: 15 },
  "amer-step-meeting": { arcs: ["amer-arc-cortes-march"], altitude: 0.4, tilt: 44, seconds: 9 },
  "amer-step-roads": { arcs: ["amer-arc-road-north"], altitude: 0.46, tilt: 40, seconds: 10 },
  "sahel-step-musa": { arcs: ["sahel-arc-musa"], altitude: 0.58, tilt: 40, seconds: 11 },
  "viking-step-vinland": { arcs: ["viking-arc-vinland"], altitude: 0.5, tilt: 34, seconds: 10 },
  "xuanzang-step-ice": { arcs: ["journey-xuanzang-leg-3"], altitude: 0.4, tilt: 46, seconds: 9 },
  "zhenghe-step-hormuz": { arcs: ["journey-zheng-he-leg-6"], altitude: 0.56, tilt: 38, seconds: 10 },
  "equiano-step-arctic": { arcs: ["journey-equiano-leg-6"], altitude: 0.7, tilt: 26, seconds: 11 },
  "punic-step-hanno": { arcs: ["punic-arc-hanno"], altitude: 0.5, tilt: 40, seconds: 11 },
  "buddha-step-faxian": { arcs: ["buddha-arc-faxian-out", "buddha-arc-faxian-home"], altitude: 0.5, tilt: 40, seconds: 11 },
  "ethio-step-adwa": { arcs: ["ethio-arc-menelik"], altitude: 0.5, tilt: 40, seconds: 11 },
  "korea-step-celadon": { arcs: ["korea-arc-celadon"], altitude: 0.5, tilt: 40, seconds: 11 },
  "russia-step-siberia": { arcs: ["russia-arc-cossacks"], altitude: 0.5, tilt: 40, seconds: 11 },
  "qing-step-dzungar": { arcs: ["qing-arc-dzungar"], altitude: 0.5, tilt: 40, seconds: 11 },
  "indep-step-boyaca": { arcs: ["indep-arc-boyaca"], altitude: 0.5, tilt: 40, seconds: 11 },
  "west-step-nimiipuu": { arcs: ["west-arc-nimiipuu"], altitude: 0.5, tilt: 40, seconds: 11 },
  "scramble-step-fashoda": { arcs: ["scramble-arc-marchand"], altitude: 0.5, tilt: 40, seconds: 11 },
};
