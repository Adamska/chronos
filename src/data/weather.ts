import type { LonLat } from "@/types/chronicle";

export type WeatherKind = "snow" | "storm" | "sand";

export interface Weather {
  readonly kind: WeatherKind;
  readonly at: LonLat;
  readonly reach: number;
}

export const STEP_WEATHER: Readonly<Record<string, Weather>> = {
  "rome-step-hannibal": { kind: "snow", at: [6.9, 45.2], reach: 3 },
  "napo-step-russia": { kind: "snow", at: [31, 55.4], reach: 8 },
  "russia-step-sunday": { kind: "snow", at: [30.3, 59.9], reach: 4 },
  "mongol-step-kyiv": { kind: "snow", at: [32, 51.5], reach: 6 },
  "byz-step-siege": { kind: "snow", at: [29, 41], reach: 2.6 },
  "korea-step-namhan": { kind: "snow", at: [127.1, 37.5], reach: 2.6 },
  "xuanzang-step-ice": { kind: "snow", at: [78.4, 41.6], reach: 3.4 },
  "indep-step-boyaca": { kind: "snow", at: [-72.6, 6], reach: 2 },
  "equiano-step-arctic": { kind: "snow", at: [18, 79.6], reach: 5 },
  "west-step-nimiipuu": { kind: "snow", at: [-109.2, 48.2], reach: 3 },
  "west-step-tears": { kind: "snow", at: [-89.5, 36.4], reach: 4 },
  "ww2-step-turn": { kind: "snow", at: [44.5, 48.7], reach: 5 },
  "mongol-step-japan": { kind: "storm", at: [129, 33.2], reach: 6 },
  "japan-step-mongols": { kind: "storm", at: [129, 33.2], reach: 6 },
  "ottoman-step-vienna-1529": { kind: "storm", at: [16.4, 48.2], reach: 2.8 },
  "battuta-step-taghaza": { kind: "sand", at: [-5, 24.4], reach: 6.5 },
};
