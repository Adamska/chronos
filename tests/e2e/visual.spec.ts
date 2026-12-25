import { expect, test } from "@playwright/test";

const DESKTOP = { width: 1440, height: 900 };
const PHONE = { width: 390, height: 844 };
const VIEWS = [
  { name: "landing", path: "/en", viewport: DESKTOP },
  { name: "landing-phone", path: "/fr", viewport: PHONE },
  { name: "story-rome", path: "/en?c=roman-empire&s=5", viewport: DESKTOP },
  { name: "story-rome-phone", path: "/fr?c=roman-empire&s=5", viewport: PHONE },
  { name: "story-silk-road", path: "/en?c=silk-road&s=4", viewport: DESKTOP },
  { name: "story-front", path: "/en?c=world-war-two&s=9", viewport: DESKTOP },
  { name: "atlas-countries", path: "/en?m=atlas&y=1200&b=countries", viewport: DESKTOP },
  { name: "atlas-religions", path: "/en?m=atlas&y=1200&b=religions", viewport: DESKTOP },
  { name: "atlas-population", path: "/fr?m=atlas&y=1900&b=population", viewport: DESKTOP },
  { name: "atlas-phone", path: "/fr?m=atlas&y=1500&b=countries", viewport: PHONE },
] as const;

test.describe("visual regression @visual", () => {
  test.skip(!process.env.VISUAL, "Run with VISUAL=1 on a machine with a stable GPU baseline.");
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  VIEWS.forEach(({ name, path, viewport }) => {
    test(name, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.addInitScript(() => window.localStorage.setItem("chronos.hint.seen", "1"));
      await page.goto(path);
      await page.waitForTimeout(9000);
      expect(await page.screenshot()).toMatchSnapshot(`${name}.png`, { maxDiffPixelRatio: 0.04, threshold: 0.25 });
    });
  });
});
