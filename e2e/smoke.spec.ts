import { expect, test } from "@playwright/test";

test.describe("public smoke", () => {
  test("home renders hero", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: /Swipe into your next role/i }),
    ).toBeVisible();
  });

  test("pricing loads tiers", async ({ page }) => {
    await page.goto("/pricing");
    await expect(page.getByRole("heading", { name: /Simple plans/i })).toBeVisible();
  });

  test("login shell", async ({ page }) => {
    await page.goto("/login");
    await expect(
      page.locator('[data-slot="card-title"]').getByText("Sign in"),
    ).toBeVisible();
  });

  test("manifest is valid JSON", async ({ request }) => {
    const res = await request.get("/manifest.webmanifest");
    expect(res.ok()).toBeTruthy();
    const json = (await res.json()) as { name?: string; icons?: unknown[] };
    expect(json.name).toBeTruthy();
    expect(Array.isArray(json.icons)).toBe(true);
  });

  test("health endpoint", async ({ request }) => {
    const res = await request.get("/api/health");
    expect(res.ok()).toBeTruthy();
    const body = (await res.json()) as { status?: string };
    expect(body.status).toBe("ok");
  });
});
