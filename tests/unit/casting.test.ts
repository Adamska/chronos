import { describe, expect, it } from "vitest";
import { CAMPAIGNS } from "@/data/campaigns";
import { leaderFor, sceneFor } from "@/scene/miniatures/casting";
import type { ModelId } from "@/scene/miniatures/models";
import { settlementModel } from "@/scene/miniatures/regions";

const SINCE: Partial<Record<ModelId, number>> = {
  aircraft: 1903, bombard: 1350, carrack: 1400, carrier: 1922, castle: 950, cathedral: 1000, chariot: -2000, chateau: 1500, clipper: 1830, coins: -650, colosseum: 80,
  eiffel: 1887, factory: 1760, frigate: 1600, ironclads: 1859, ishtar: -600, keep: 950, knights: 1000, lighthouse: -300, locomotive: 1804, medina: 640, medinab: 640,
  mosque: 640, musketeers: 1520, obelisk: -2000, pagoda: 400, parliament: 1700, polis: -800, powder: 1500, press: 700, pyramids: -2670, rocket: 1942, steamer: 1807,
  tajmahal: 1632, tank: 1916, telegraph: 1837, ziggurat: -3600,
};
const UNTIL: Partial<Record<ModelId, number>> = { bronzebattle: 500, castrum: 550, chariot: -200, legion: 500, phalanx: 100, pyramids: -30, ramming: 1600, sumer: 640 };

describe("casting", () => {
  it("never shows a model before it existed or after it vanished", () => {
    const wrong = CAMPAIGNS.flatMap((campaign) => campaign.events).flatMap((event) => {
      const model = sceneFor(event);
      return event.year < (SINCE[model] ?? -Infinity) || event.year > (UNTIL[model] ?? Infinity) ? [`${event.id} (${event.year}) shows ${model}`] : [];
    });
    expect(wrong).toEqual([]);
  });

  it("builds towns that fit their place and time", () => {
    expect(settlementModel([31, 29.8], -3100)).toBe("village");
    expect(settlementModel([31, 29.8], -2500)).toBe("pyramids");
    expect(settlementModel([-99, 19.4], 1400)).toMatch(/^altepetl/);
  });

  it("puts a commander at the head of an army only while alive", () => {
    expect(leaderFor(-331, "alexander march")).toBe("macedon");
    expect(leaderFor(-300, "alexander march")).toBeUndefined();
    expect(leaderFor(1812, "napo-arc-moscow")).toBe("emperor");
  });
});
