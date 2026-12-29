import { test, expect } from "@playwright/test";

test.describe("Frogo URL Ads Portal Browser E2E", () => {
  test("homepage renders hero, SDK links, and quick start tabs", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
    await expect(
      page.getByRole("link", { name: /frogo-url-ads-android/i }).first()
    ).toBeVisible();
    await page.getByRole("tab", { name: /iOS/i }).click();
    await expect(page.getByText("import FrogoUrlAds")).toBeVisible();
  });

  test("homepage promo video and poster are served", async ({ page }) => {
    await page.goto("/");
    const video = page.locator("video");
    await expect(video).toBeVisible();
    const src = await video.getAttribute("src");
    expect((await page.request.get(src ?? "")).status()).toBe(200);
    const poster = await video.getAttribute("poster");
    expect((await page.request.get(poster ?? "")).status()).toBe(200);
  });

  test("docs, formats, platforms, and privacy routes render cleanly", async ({
    page,
  }) => {
    for (const route of ["/docs/", "/formats/", "/platforms/", "/privacy/"]) {
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      await expect(page.locator("h1")).toBeVisible();
    }
  });

  test("404 fallback page renders cleanly for unknown routes", async ({
    page,
  }) => {
    const response = await page.goto("/route-does-not-exist-404/");
    expect(response?.status()).toBe(404);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.getByRole("main").locator('a[href="/"]')).toBeVisible();
  });
});
