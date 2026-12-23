# 7Mountain Poker

Die [Website](https://7mountain-poker.vercel.app) stellt den [Poker-Timer](https://7mountainpoker.vercel.app) vor. Die Uhr im Titelbild ist eine bedienbare Demo mit acht Beispielleveln. Sie speichert keine Turnierdaten. Alle Startbuttons öffnen die eigenständige App.

## Entwicklung

Next.js 16, React, TypeScript und Tailwind CSS 4. Für eine neue Arbeitskopie die Pakete und die beiden Testbrowser installieren.

```bash
cd "$HOME/Claudeprojekte/7mountain-poker-website"
npm ci
npx playwright install chromium webkit
```

Lokale Vorschau auf [127.0.0.1](http://127.0.0.1:3000).

```bash
cd "$HOME/Claudeprojekte/7mountain-poker-website"
npm run dev -- --hostname 127.0.0.1
```

## Inhalt und Bildmaterial

- Die Seite bildet die veröffentlichte App 7.24.0 ab. Die aktuellen Highlights sind Spielerprofile, Progressive KO und der gemeinsame Zuschauerlink. Bei neuen Releases die Texte in `src/lib/i18n.ts` mit dem Handbuch der App abgleichen.
- Die 16 Bilder in `public/screenshots` sind Ausschnitte aus dem lokalen Produktionsbuild der App 7.24.0 in Deutsch und Englisch. Die gezeigten Funktionen gibt es in 7.24. Der Schnellstart verwendet Platzhalter, die Ligabilder verwenden eine fiktive Saison. Für Fernbedienung und Zuschaueransicht wurden zwei isolierte Browserprofile mit dem lokalen Testtransport der App gekoppelt. Die Betragsanzeige wurde ausgeblendet.
- Titelmotiv und Ratgeberfoto sind KI-generierte Illustrationen. Die Demo liegt als HTML über dem Tablet in `public/table-night.webp`. Bei einem Bildwechsel die Position in `src/app/globals.css` anpassen. Die Bildschirmfotos in der Galerie können mit Tastatur und Touch vergrößert werden.
- `src/lib/features.ts` enthält die fünf Funktionsseiten und Alternativtexte. Die sieben Blogartikel liegen in `src/app/blog`. Deutsch und Englisch teilen sich URLs. Impressum und Datenschutz sind deutsch.
- `src/lib/support.ts` enthält die beiden freiwilligen Unterstützungslinks. Die Website verarbeitet keine Zahlungen.
- Die Sitemap enthält 17 öffentliche URLs. Die Startseite hat ein eigenes Vorschaubild, Unterseiten verwenden `subpageMeta` und die Route `/og`.

## Prüfung vor der Veröffentlichung

```bash
cd "$HOME/Claudeprojekte/7mountain-poker-website"
npm run lint
npm run build
npx playwright test --workers=3
```

Die Tests starten den Build auf Port 3283 und prüfen per Chromium und WebKit die Seiten der Sitemap, Canonicals, horizontale Überläufe, Sprachwechsel, Demo, Galerie, Supportlinks und Fehlerstatus. Vercel veröffentlicht Änderungen am Branch `main`.

[Kontakt](mailto:sevenmountainpoker@icloud.com)
