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

- Die Website bildet die veröffentlichte App 7.24.1 ab. `src/lib/appRelease.ts` enthält den geprüften Versionsstand und die drei Schnellstartvorlagen. Startseite, strukturierte Daten und Chipratgeber verwenden diese Werte. Bei einem neuen Release zuerst die veröffentlichte Version prüfen und die Inhalte mit dem Handbuch in beiden Sprachen abgleichen.
- Die 16 Bilder in `public/screenshots` zeigen die App in Deutsch und Englisch. Beide Bilder des Blindgenerators stammen aus der veröffentlichten Version 7.24.1. Die übrigen 14 Ausschnitte zeigen weiterhin gültige Ansichten des lokalen Produktionsbuilds 7.24.0. Der Schnellstart verwendet Platzhalter, die Ligabilder verwenden eine fiktive Saison. Für Fernbedienung und Zuschaueransicht wurden zwei isolierte Browserprofile mit dem lokalen Testtransport der App gekoppelt. Die Betragsanzeige wurde ausgeblendet.
- Titelmotiv und Ratgeberfoto sind KI-generierte Illustrationen. Die Demo liegt als HTML über dem Tablet in `public/table-night.webp`. Bei einem Bildwechsel die Position in `src/app/globals.css` anpassen. Die Bildschirmfotos in der Galerie können mit Tastatur und Touch vergrößert werden.
- `src/lib/features.ts` enthält die fünf Funktionsseiten und Alternativtexte. Die sieben Blogartikel liegen in `src/app/blog`. Deutsch und Englisch teilen sich URLs. Impressum und Datenschutz sind deutsch.
- `src/lib/support.ts` steuert die freiwillige Unterstützung. Buy Me a Coffee ist aktiv. Der beendete PayPal-Pool ist ausgeblendet. Für eine Reaktivierung zuerst die Zielseite auf eine offene Beitragsmöglichkeit prüfen und den neuen Link unter `SUPPORT_LINKS.paypal` eintragen. Der HTTP-Status allein genügt nicht. Die Website verarbeitet keine Zahlungen.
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
