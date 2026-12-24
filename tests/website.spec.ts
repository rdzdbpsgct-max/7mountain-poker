import { test, expect } from "@playwright/test";
import { appVersion, presets } from "../src/lib/appRelease";
import { supportProviders } from "../src/lib/support";

test("Sitemap, Überschriften, Canonicals und Seitenbreite", async ({ page, request }) => {
  test.setTimeout(90000);
  const xml = await (await request.get("/sitemap.xml")).text();
  const links = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), (entry) => entry[1]);
  expect(links).toHaveLength(18);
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
  await expect(page.locator(".switches button")).toHaveCount(6);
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
    const freePlay = page.locator("details").filter({ hasText: /Wie spielen wir ohne Geld|How do we play without money/ });
    await freePlay.locator("summary").click();
    await expect(freePlay.locator("p")).toContainText(
      lang === "de" ? "Startgeld, Rebuy und Add-on jeweils auf 0" : "buy-in, rebuy and add-on costs to 0",
    );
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
    // App computeIcmEquity([50000, 30000, 20000], [50, 30, 20]).
    await expect(
      page.locator("article table").first().locator("tbody tr td:last-child"),
    ).toHaveText([38.39, 32.75, 28.86].map((n) => n.toLocaleString(lang) + "%"));
  }
});

test("Spielabend, Anleitung, Bilder und Freigabehinweis", async ({ page }) => {
  for (const lang of ["de", "en"] as const) {
    await page.goto("/");
    const menu = page.locator(".hamburger");
    if (await menu.isVisible()) await menu.click();
    await page.locator(`[lang="${lang}"][aria-pressed]`).click();
    await expect(page.locator('nav a[href="/features/spielabend"]')).toHaveText(lang === "de" ? "Spielabend" : "Game night");
    await page.locator(".switches button").last().click();
    const scene = page.locator(".showcase");
    await expect(scene.locator(".shot-night img")).toHaveAttribute("src", `/screenshots/night-${lang}.webp`);
    await scene.locator('a[href="/features/spielabend"]').click();
    await expect(page.locator("h1")).toHaveText(lang === "de" ? "Ein Pokerabend ohne Geld" : "A poker night without money");
    await expect(page.locator("main section")).toHaveCount(8);
    const steps = page.locator("main section");
    await expect(steps.nth(4)).toContainText(lang === "de" ? "Zeitlimit in Minuten" : "Time limit in minutes");
    await expect(steps.nth(5)).toContainText(lang === "de" ? "Letzte Hand nachtragen" : "Record final hand");
    await expect(steps.nth(5)).toContainText(lang === "de" ? "Stichentscheid bestätigt" : "Tie-break confirmed");
    await expect(steps.nth(7)).toContainText(lang === "de" ? "Platzpunkte" : "placement points");
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
    await expect(page.locator("main section + .shot-kit")).toHaveCount(1);
    await expect(page.locator("main section + .shot-bracket")).toHaveCount(1);
    await expect(page.locator("main")).toContainText(lang === "de" ? "Portal online öffnen" : "Open portal online");
    const guide = lang === "de" ? "handbuch.de.md" : "manual.en.md";
    await expect(page.locator(`a[href$="/docs/${guide}"]`)).toHaveCount(1);
    for (const shot of ["night", "bracket", "kit"]) {
      await page.locator(".shot-" + shot).click();
      const dlg = page.getByRole("dialog");
      const image = dlg.locator("img");
      await expect(image).toHaveAttribute("src", `/screenshots/${shot}-${lang}.webp`);
      await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
      await dlg.getByRole("button").click();
      await expect(dlg).not.toBeVisible();
    }
    await page.locator('a[href="/blog/poker-chips-guide"]').click();
    await expect(page.locator('aside a[href="/features/spielabend"]')).toContainText(
      lang === "de" ? "Spielabend Schritt für Schritt" : "Game night step by step",
    );
  }
  await page.goto("/datenschutz");
  await expect(page.locator("main")).toContainText("#club=");
  await expect(page.locator("main")).toContainText("Compare the codes");
});

test("Rechtstexte, deutsche Originale, Unterstützung und 404 in beiden Sprachen", async ({ page }) => {
  async function select(lang: "de" | "en") {
    const menu = page.locator(".hamburger");
    if (await menu.isVisible()) await menu.click();
    await page.locator(`[lang="${lang}"][aria-pressed]`).click();
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
  }
  for (const [path, de, en] of [
    ["/impressum", "Impressum", "Legal notice"],
    ["/datenschutz", "Datenschutzerklärung", "Privacy policy"],
  ]) {
    await page.goto(path);
    const main = page.locator("main");
    const title = main.getByRole("heading", { level: 1 });
    await expect(title).toHaveText(de);
    const original = await main.innerText();
    const urls = () => main.locator("a").evaluateAll((links) => links.map((link) => link.getAttribute("href")));
    const references = await urls();
    const sections = await main.locator("h2, h3").count();
    await select("en");
    await expect(main).toHaveAttribute("lang", "en");
    await expect(title).toHaveText(en);
    await expect(main).toContainText("provided for information only");
    await expect(main.locator("h2, h3")).toHaveCount(sections);
    expect(await urls()).toEqual(references);
    if (path === "/datenschutz") {
      await expect(main).toContainText("#club=");
      await expect(main).toContainText("Compare the codes");
      await expect(main).toContainText("Article 6(1)(f) GDPR");
    }
    await page.reload();
    await expect(title).toHaveText(en);
    await main.getByRole("button", { name: "Read the German original" }).click();
    await expect(main).toHaveAttribute("lang", "de");
    await expect(title).toHaveText(de);
    expect(await main.innerText()).toEqual(original);
  }
  await page.goto("/unterstuetzen");
  await expect(page.locator("h1")).toHaveText("Einen Kaffee für die Entwicklung?");
  await select("en");
  await expect(page.locator("h1")).toHaveText("Buy the developer a coffee?");
  const response = await page.goto("/missing-page");
  expect(response?.status()).toBe(404);
  await expect(page.locator("h1")).toHaveText("This card is missing from the deck");
  await select("de");
  await expect(page.locator("h1")).toHaveText("Diese Karte liegt nicht im Deck");
  await page.getByRole("link", { name: "Zur Startseite" }).click();
  await expect(page.locator(".hero h1")).toContainText("Dein Pokerturnier.");
});

test("Fehleransicht behält die Sprachwahl und lädt die Seite erneut", async ({ page }) => {
  await page.goto("/");
  // Simulate a rendering failure in the quick start list without shipping a test route.
  const restore = await page.evaluateHandle(() => {
    const format = Number.prototype.toLocaleString;
    Number.prototype.toLocaleString = function (...args) {
      if (this.valueOf() === 10000) throw new Error("Test render failure");
      return format.apply(this, args);
    };
    return () => { Number.prototype.toLocaleString = format; };
  });
  const menu = page.locator(".hamburger");
  if (await menu.isVisible()) await menu.click();
  await page.getByLabel("English").click();
  await expect(page.locator("h1")).toHaveText("Something went wrong");
  await page.getByLabel("Deutsch").click();
  await expect(page.locator("h1")).toHaveText("Da ist etwas schiefgelaufen");
  await restore.evaluate((reset) => reset());
  await page.getByRole("button", { name: "Erneut versuchen" }).click();
  await expect(page.locator(".hero h1")).toContainText("Dein Pokerturnier.");
});

test("Open-Graph-Vorschau für den Spielabend", async ({ page, request }) => {
  await page.goto("/features/spielabend");
  const url = new URL((await page.locator('meta[property="og:image"]').getAttribute("content"))!);
  expect(url.pathname).toBe("/og");
  expect(url.searchParams.get("title")).toContain("Pokerabend ohne Geld");
  const path = url.pathname + url.search;
  const image = await request.get(path);
  expect(image.status()).toBe(200);
  expect(image.headers()["content-type"]).toContain("image/png");
  const size = await page.evaluate(async (src) => {
    const preview = new Image();
    preview.src = src;
    await preview.decode();
    return [preview.naturalWidth, preview.naturalHeight];
  }, path);
  expect(size).toEqual([1200, 630]);
});
