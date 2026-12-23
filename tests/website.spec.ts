import { test, expect } from "@playwright/test";

test("Sitemap, Überschriften, Canonicals und Seitenbreite", async ({ page, request }) => {
  test.setTimeout(90000);
  const xml = await (await request.get("/sitemap.xml")).text();
  const links = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), (entry) => entry[1]);
  expect(links).toHaveLength(17);
  for (const link of links) {
    const target = new URL(link);
    const response = await page.goto(target.pathname);
    expect(response?.status(), link).toBe(200);
    await expect(page.locator("h1"), link).toHaveCount(1);
    const canonical = await page.locator("link[rel=canonical]").getAttribute("href");
    expect(new URL(canonical!).href).toBe(target.href);
    await page.evaluate(() => document.fonts.ready);
    expect
      .soft(
        await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
        link,
      )
      .toBe(0);
  }
  expect((await request.get("/missing-page")).status()).toBe(404);
});

test("Demo, Galerie und Vergrößerung", async ({ page }) => {
  await page.goto("/");
  const clock = page.getByRole("timer");
  await expect(clock).toHaveText("09:44");
  await page.getByLabel("Nächstes Level").click();
  await expect(clock).toHaveText("12:00");
  await page.getByLabel("Demo starten").click();
  await expect(clock).not.toHaveText("12:00");
  await page.getByLabel("Demo anhalten").click();
  await page.getByLabel("Voriges Level").click();
  await expect(page.locator(".demo-level")).toHaveText("Level 4");
  await page.getByText("App entdecken").click();
  await expect(page.locator("#einblicke h2")).toBeInViewport();
  await expect(page.locator(".switches button")).toHaveCount(5);
  for (const item of await page.locator(".switches button").all()) {
    await item.click();
    await expect(item).toHaveAttribute("aria-pressed", "true");
    for (const shot of await page.locator(".product button.shot").all()) {
      await shot.click();
      const dlg = page.getByRole("dialog");
      await expect(dlg).toBeVisible();
      await expect
        .poll(() => dlg.locator("img").evaluate((el) => (el as HTMLImageElement).naturalWidth))
        .toBeGreaterThan(0);
      await page.keyboard.press("Escape");
      await expect(dlg).not.toBeVisible();
    }
  }
  await expect(page.locator("#support a[href*='paypal.com/pool/']")).toHaveCount(1);
  await expect(page.locator("#support a[href*='buymeacoffee.com/']")).toHaveCount(1);
});

test("Sprachwahl, Unterseite und Rückweg", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  const menu = page.locator(".hamburger");
  if (await menu.isVisible()) await menu.click();
  await page.getByLabel("English").click();
  await expect(page.locator(".hero h1")).toContainText("Your rules.");
  await page.getByRole("navigation").getByText("Features").click();
  await page.locator(".benefits a").last().click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Your poker league");
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Your poker league");
  await expect(page.locator(".shot-profile")).toBeVisible();
  await page.getByText("All features", { exact: false }).first().click();
  await expect(page.locator(".benefits")).toBeInViewport();
  expect(errors).toEqual([]);
});
