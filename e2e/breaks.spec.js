"use strict";

const { test, expect } = require("./fixtures");

test("front matter breaks: true turns soft line breaks into <br>", async ({ page }) => {
  await page.goto("breaks.html");
  const paragraph = page.locator(".content p", { hasText: "First line" });
  await expect(paragraph.locator("br")).toHaveCount(1);
});

test("breaks stays off by default and does not leak into later pages", async ({ page }) => {
  await page.goto("no-page-info.html");
  const paragraph = page.locator(".content p", { hasText: "First line" });
  await expect(paragraph).toBeVisible();
  await expect(paragraph.locator("br")).toHaveCount(0);
});
