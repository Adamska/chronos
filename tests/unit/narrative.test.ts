import { describe, expect, it } from "vitest";
import { linkText, splitHook } from "@/components/story/narrative";
import { CATALOG } from "@/data/catalog";
import { COVERS } from "@/data/covers";
import { LIBRARY } from "@/data/library";
import { storyOf } from "@/data/story";
import { extentOf } from "@/data/storyExtent";
import { FEATURED_STORIES, STORY_META } from "@/data/storyMeta";

describe("narration", () => {
  it("splits the opening sentence from the rest without losing text", () => {
    for (const campaign of LIBRARY) {
      for (const step of storyOf(campaign).steps) {
        const [hook, rest] = splitHook(step.narration);
        expect(hook.length, step.id).toBeGreaterThan(0);
        expect([hook, rest].filter(Boolean).join(" ").replace(/\s+/g, " "), step.id).toBe(step.narration.replace(/\s+/g, " "));
      }
    }
  });

  it("does not stop at an abbreviated date", () => {
    expect(splitHook("Fondée en 753 av. J.-C. selon la tradition, Rome grandit. Elle domine le Latium.")[0]).toBe("Fondée en 753 av. J.-C. selon la tradition, Rome grandit.");
  });

  it("links each name once and keeps whole words", () => {
    const parts = linkText("Rome faced Romeo. Rome won.", [{ text: "Rome", kind: "event", id: "r" }], new Set());
    expect(parts.filter((part) => part.term).map((part) => part.text)).toEqual(["Rome"]);
    expect(parts.map((part) => part.text).join("")).toBe("Rome faced Romeo. Rome won.");
  });
});

describe("story presentation", () => {
  it("gives every story a cover, an opening question and a place", () => {
    for (const entry of CATALOG) {
      expect(COVERS[entry.id]?.page, entry.id).toMatch(/^https:\/\/commons\.wikimedia\.org\//);
      expect(STORY_META[entry.id]?.question.en, entry.id).toMatch(/\?$/);
      expect(STORY_META[entry.id]?.question.fr, entry.id).toMatch(/\?$/);
    }
    expect(FEATURED_STORIES.every((id) => CATALOG.some((entry) => entry.id === id))).toBe(true);
  });

  it("only ships covers with a licence that allows reuse", () => {
    for (const [id, cover] of Object.entries(COVERS)) expect(cover.license, id).toMatch(/^(Public domain|CC0|CC BY \d)/);
  });

  it("frames content that crosses the antimeridian without wrapping round the globe", () => {
    const extent = extentOf([[178, -17], [-172, -14]]);
    expect(Math.abs(extent?.center[0] ?? 0)).toBeGreaterThan(170);
    expect(extent?.radius ?? 180).toBeLessThan(12);
  });
});
