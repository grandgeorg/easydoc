"use strict";

const { test, expect } = require("./fixtures");

test.describe("phone width", () => {
  test.use({ viewport: { width: 375, height: 700 } });

  test("wide tables scroll inside their wrapper, not the page", async ({ page }) => {
    await page.goto("tables.html");
    const scroller = page.locator(".table-scroll").first();

    await expect(scroller).toHaveCSS("overflow-x", "auto");
    expect(await scroller.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)
    ).toBe(false);

    // text columns are not squeezed to one word per line
    const description = scroller.locator("td", { hasText: "Generates the auto index" });
    expect((await description.boundingBox()).width).toBeGreaterThan(150);
  });

  test("small tables keep their natural width and don't scroll", async ({ page }) => {
    await page.goto("tables.html");
    const scroller = page.locator(".table-scroll").nth(1);
    expect(await scroller.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(false);
  });
});

test("above 640px tables are not scroll containers", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.goto("tables.html");
  await expect(page.locator(".table-scroll").first()).toHaveCSS("overflow-x", "visible");
});
