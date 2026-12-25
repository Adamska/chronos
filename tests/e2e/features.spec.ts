import { type Page, expect, test } from "@playwright/test";

async function open(page: Page, path: string) {
  await page.addInitScript(() => window.localStorage.setItem("chronos.hint.seen", "1"));
  await page.goto(path);
  await expect(page.locator("canvas")).toBeVisible();
}

async function openSettings(page: Page) {
  await page.getByRole("button", { name: "Display and accessibility" }).first().click();
  await expect(page.getByRole("region", { name: "Display and accessibility" })).toBeVisible();
}

function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  return errors;
}

test("opens each act with a title card", async ({ page }) => {
  await open(page, "/en?c=roman-empire&s=1");
  await expect(page.locator(".act-card")).toContainText("A City Among Others");
});

test("lists the objects of the map for keyboard users", async ({ page }) => {
  await open(page, "/en?c=roman-empire&s=5");
  const outline = page.getByRole("navigation", { name: "Objects on the map" });
  const first = outline.getByRole("button").first();
  await first.focus();
  await expect(first).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page.locator("aside h2").first()).not.toBeEmpty();
});

test("plays period music and ambience without errors", async ({ page }) => {
  await page.addInitScript(() => {
    const levels = { peak: 0 };
    Object.assign(window, { levels });
    const connect = AudioNode.prototype.connect as (this: AudioNode, ...args: unknown[]) => unknown;
    Object.assign(AudioNode.prototype, {
      connect(this: AudioNode, ...args: unknown[]) {
        if (args[0] instanceof AudioDestinationNode) {
          const meter = this.context.createAnalyser();
          const samples = new Float32Array(meter.fftSize);
          connect.call(this, meter);
          window.setInterval(() => {
            meter.getFloatTimeDomainData(samples);
            levels.peak = samples.reduce((peak, sample) => Math.max(peak, Math.abs(sample)), levels.peak);
          }, 50);
        }
        return connect.apply(this, args);
      },
    });
  });
  const errors = collectErrors(page);
  await open(page, "/en?c=silk-road&s=3");
  await openSettings(page);
  await page.getByRole("switch", { name: /Period music/ }).click();
  await page.waitForTimeout(4000);
  const music = await page.evaluate(() => (window as unknown as { levels: { peak: number } }).levels.peak);
  expect(music).toBeGreaterThan(0.01);
  expect(music).toBeLessThan(1);
  await page.getByRole("switch", { name: /Ambient sound/ }).click();
  await page.waitForTimeout(1500);
  expect(errors).toEqual([]);
});

test("records a short film", async ({ page }) => {
  await open(page, "/en?c=roman-empire&s=4");
  await openSettings(page);
  const download = page.waitForEvent("download", { timeout: 40_000 });
  await page.getByRole("button", { name: "Record a short film" }).click();
  await expect(page.getByText("Recording 15 seconds")).toBeVisible();
  const file = await download;
  expect(file.suggestedFilename()).toMatch(/^chronos-.+\.(mp4|webm)$/);
  await file.saveAs(test.info().outputPath(file.suggestedFilename()));
});

test("embeds a view without the interface", async ({ page }) => {
  await open(page, "/en?c=roman-empire&s=4&embed=1");
  await expect(page.getByRole("button", { name: "Open in Chronos" })).toBeVisible();
  await expect(page.getByRole("tab", { name: "Atlas" })).toHaveCount(0);
});

test("accepts valid error reports only", async ({ request }) => {
  const valid = await request.post("/api/errors", { data: { source: "test", message: "Error: sample" } });
  expect(valid.status()).toBe(204);
  expect((await request.post("/api/errors", { data: { message: 4 } })).status()).toBe(400);
  expect((await request.post("/api/errors", { data: { source: "test", message: "x".repeat(9000) } })).status()).toBe(413);
});

test("opens a visited story offline", async ({ page, context }) => {
  const step = page.getByRole("region", { name: "The Roman Empire" }).getByText(/^Step 2 of \d+/);
  await open(page, "/en?c=roman-empire&s=2");
  await page.evaluate(async () => void (await navigator.serviceWorker.ready));
  await page.reload();
  await expect(step).toBeVisible();
  await page.waitForTimeout(3000);
  await context.setOffline(true);
  await page.reload();
  await expect(step).toBeVisible();
  await expect(page.locator("canvas")).toBeVisible();
});

test("presents a story full screen and returns", async ({ page }) => {
  await open(page, "/en?c=revolution-napoleon&s=13");
  await expect(page.getByText(/^Step 13 of \d+/)).toBeVisible();
  await page.keyboard.press("p");
  await expect(page.getByRole("button", { name: "Leave presentation" })).toBeVisible();
  await expect(page.getByRole("tab", { name: "Atlas" })).toHaveCount(0);
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("heading", { level: 1 })).not.toHaveText("The Road to Moscow");
  await page.getByRole("button", { name: "Leave presentation" }).click();
  await expect(page.getByText(/^Step 14 of \d+/)).toBeVisible();
});

test("explains a difficult word", async ({ page }) => {
  await open(page, "/en?c=revolution-napoleon&s=13");
  await page.getByRole("button", { name: "blockade", exact: true }).focus();
  await expect(page.getByRole("tooltip")).toContainText("stopping ships");
});
