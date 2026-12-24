"use strict";

const { test, expect, fixturePages } = require("./fixtures");

for (const file of fixturePages()) {
  test(`${file} renders without browser errors`, async ({ page }) => {
    await page.goto(file);
    await expect(page).toHaveTitle(/^Fixture/);
    await expect(page.locator("main.page .content h1")).toBeVisible();
    await expect(page.locator(".page-meta .mtime")).toBeVisible();
    await expect(page.locator("body")).toHaveClass(new RegExp(`\\bpg-${file.replace(/\.html$/, "")}\\b`));
  });
}

test("code blocks are highlighted by Prism", async ({ page }) => {
  await page.goto("index.html");
  await expect(page.locator(".content pre code .token").first()).toBeVisible();
});

test("custom containers are rendered", async ({ page }) => {
  await page.goto("index.html");
  await expect(page.locator(".content .tip")).toContainText("A tip container.");
});

test("==text== is rendered as themed <mark>, but not inside inline code", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("index.html");
  const mark = page.locator(".content mark");
  await expect(mark).toHaveText("marked text");
  await expect(page.locator(".content code", { hasText: "==not in code==" })).toBeVisible();
  await expect(mark).toHaveCSS("background-color", "rgb(51, 51, 204)");

  await page.locator(".theme-toggle").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(mark).toHaveCSS("background-color", "rgb(153, 204, 255)");
});
