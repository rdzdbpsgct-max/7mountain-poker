import { test, expect } from "@playwright/test";
import { appVersion, presets } from "../src/lib/appRelease";
import { supportProviders } from "../src/lib/support";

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
  for (const path of ["/", "/unterstuetzen"]) {
    if (path !== "/") await page.goto(path);
    const links = page.locator("main a[target='_blank']");
    await expect(page.locator("main a[href='https://buymeacoffee.com/7mountain']")).toHaveCount(1);
    await expect(page.locator("a[href*='9q4aibU9yJ']")).toHaveCount(0);
    for (const provider of supportProviders) {
      await expect(links.and(page.locator(`[href="${provider.url}"]`))).toHaveCount(1);
    }
  }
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

test("Versionshinweise, Offline-Hilfe und Zahlenbeispiele in DE und EN", async ({ page }) => {
  for (const lang of ["de", "en"] as const) {
    await page.goto("/");
    const menu = page.locator(".hamburger");
    if (await menu.isVisible()) await menu.click();
    await page.locator(`[lang="${lang}"][aria-pressed]`).click();
    await expect(page.locator("#pro-features h3").first()).toContainText(appVersion);
    const metadata = JSON.parse(
      (await page.locator('script[type="application/ld+json"]').first().textContent())!,
    );
    expect(
      metadata.find((data: { "@type": string }) => data["@type"] === "WebApplication")
        .softwareVersion,
    ).toBe(appVersion);
    const offline = page
      .locator("details")
      .filter({ hasText: /offline|ohne Internet/i })
      .first();
    await offline.locator("summary").click();
    await expect(offline.locator("p")).toContainText(
      lang === "de" ? "Lokalen Betrieb prüfen" : "Check local services",
    );
    for (const [i, preset] of presets.entries()) {
      const row = page.locator(".preset").nth(i);
      await expect(row).toContainText(preset.chips.toLocaleString(lang));
      await expect(row).toContainText(preset.duration);
    }

    await page.goto("/blog/poker-chips-guide");
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    const tables = page.locator("section:has(tfoot) table");
    await expect(tables).toHaveCount(presets.length);
    for (const [i, preset] of presets.entries()) {
      const table = tables.nth(i);
      const counts = await table.locator("tbody tr").evaluateAll((rows) =>
        rows.map((r) =>
          Array.from(r.querySelectorAll("td"))
            .slice(1)
            .map((cell) => Number(cell.innerText.replace(/\D/g, ""))),
        ),
      );
      expect(counts.reduce((sum, [value, count]) => sum + value * count, 0)).toEqual(preset.chips);
      await expect(table.locator("tfoot td").last()).toHaveText(preset.chips.toLocaleString(lang));
    }
    await page.goto("/blog/icm-erklaert");
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    // App 7.24.1 computeIcmEquity([50000, 30000, 20000], [50, 30, 20]).
    await expect(
      page.locator("article table").first().locator("tbody tr td:last-child"),
    ).toHaveText([38.39, 32.75, 28.86].map((n) => n.toLocaleString(lang) + "%"));
  }
});
