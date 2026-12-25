import { createRequire } from "node:module";
import { type Page, expect, test } from "@playwright/test";

const AXE = createRequire(__filename).resolve("axe-core");
const RULES = ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"];
const PHONE = { width: 390, height: 844 };
const PHONE_SIDEWAYS = { width: 844, height: 390 };
const TABLET = { width: 820, height: 1180 };

const VIEWS = [
  { name: "the welcome page", path: "/en" },
  { name: "a title screen", path: "/en?c=roman-empire" },
  { name: "a story step", path: "/fr?c=roman-empire&s=9" },
  { name: "the last step", path: "/en?c=roman-empire&s=16" },
  { name: "the atlas", path: "/fr?m=atlas&y=1500&b=countries&o=events,cities" },
  { name: "a story on a phone", path: "/en?c=roman-empire&s=9", viewport: PHONE },
  { name: "the sources page", path: "/en/about" },
] as const;

interface Violation {
  readonly id: string;
  readonly nodes: readonly { readonly html: string }[];
}

async function violations(page: Page): Promise<readonly string[]> {
  await page.addScriptTag({ path: AXE });
  const found = await page.evaluate(async (rules) => {
    const { axe } = window as unknown as { axe: { run: (root: Document, options: object) => Promise<{ violations: Violation[] }> } };
    return (await axe.run(document, { runOnly: rules })).violations;
  }, RULES);
  return found.map(({ id, nodes }) => `${id}: ${nodes[0]?.html.slice(0, 160)}`);
}

VIEWS.forEach((view) => {
  test(`meets WCAG AA on ${view.name}`, async ({ page }) => {
    if ("viewport" in view) await page.setViewportSize(view.viewport);
    await page.addInitScript(() => window.localStorage.setItem("chronos.hint.seen", "1"));
    await page.goto(view.path);
    await page.waitForTimeout(4000);
    expect(await violations(page)).toEqual([]);
  });
});

test("keeps the text readable on a phone held sideways", async ({ page }) => {
  await page.setViewportSize(PHONE_SIDEWAYS);
  await page.goto("/en?c=roman-empire&s=9");
  await expect(page.getByRole("heading", { level: 2 }).first()).toBeInViewport({ ratio: 1 });
  await expect(page.getByRole("article").getByText(/After a century of civil war/)).toBeInViewport();
});

test("uses the sheet layout on an upright tablet", async ({ page }) => {
  await page.setViewportSize(TABLET);
  await page.goto("/en?c=roman-empire&s=9");
  await expect(page.getByRole("heading", { level: 2 }).first()).toBeVisible();
  const box = await page.getByRole("region", { name: "The Roman Empire" }).boundingBox();
  expect(box?.width).toBe(TABLET.width);
  expect(box?.y).toBeGreaterThan(TABLET.height * 0.5);
});

test("answers an unknown address with its own page", async ({ page }) => {
  const response = await page.goto("/en/nowhere");
  expect(response?.status()).toBe(404);
  await expect(page.getByText("Terra incognita")).toBeVisible();
});

test("holds the figures still on request", async ({ page }) => {
  await page.addInitScript(() => window.localStorage.setItem("chronos.hint.seen", "1"));
  await page.goto("/en?m=atlas&y=1500");
  await page.getByRole("button", { name: "Display and accessibility" }).click();
  const toggle = page.getByRole("switch", { name: /Hold the figures still/ });
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-checked", "true");
});
