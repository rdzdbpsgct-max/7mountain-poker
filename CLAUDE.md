@AGENTS.md

# 7Mountain Poker – Website

- Website https://7mountain-poker.vercel.app · eigenständige Webapp https://7mountainpoker.vercel.app
- Website in Next.js 16 mit App Router, React, TypeScript und Tailwind CSS 4. Vercel veröffentlicht den Branch main.
- Die Webapp liegt separat in ../7mountainpoker-claude. Bei Updates den veröffentlichten Stand mit CHANGELOG.md und docs/handbuch.de.md der App vergleichen. Unveröffentlichte Funktionen als Vorschau kennzeichnen.
- Aktueller Abgleich mit der App 8.0.1. Version und Vorlagen in src/lib/appRelease.ts, Texte in src/lib/i18n.ts.
- Startseite in LandingPageContent, Demo in TimerDemo, Bildgalerie mit ImageLightbox. Das Tablet ist Teil des Hintergrundmotivs. Bei Bildwechsel die prozentualen Koordinaten von .tablet in globals.css prüfen.
- Sechs Funktionsseiten verwenden FeaturePage und src/lib/features.ts, der Blog enthält sieben zweisprachige Artikel. Rechtstexte im deutschen Original und als englische Informationsübersetzung pflegen. LegalPage erlaubt das direkte Umschalten zum Original. Alle 18 öffentlichen Seiten stehen in src/app/sitemap.ts.
- Sprachwahl über useLocale mit dem Schlüssel 7mp-locale. Für DE und EN dieselben URLs verwenden. SSR startet auf Deutsch. StatusPage nutzt den Sprachschalter auch bei Fehlern und 404. Bei Fehlern über Nexts retry() neu laden.
- Website-Signet als Berg im Pik in BrandMark.tsx. Kopfzeile und OG-Bilder verwenden dieselbe Vorlage. Screenshots unter public/screenshots als sprachspezifische WebP-Dateien mit fiktiven Daten. Keine echten Namen, Einladungen oder Geldbeträge in Produktbildern.
- Freiwillige Unterstützung ohne Gegenleistung getrennt vom Turnier darstellen. Links in src/lib/support.ts. PayPal nur mit einem aktiven Link anzeigen.
- Gemeinsame Metadaten über src/lib/metadata.ts. Startseitenvorschau in opengraph-image.tsx, Unterseiten über /og. Für Next 16.5 die Standardlaufzeit Node.js verwenden.

## Lokal starten

```bash
cd "$HOME/Claudeprojekte/7mountain-poker-website"
npm run dev -- --hostname 127.0.0.1
```

## Verifikation

```bash
cd "$HOME/Claudeprojekte/7mountain-poker-website"
npm run lint
npm run build
npx playwright test --workers=3
```

Playwright startet den Produktionsbuild auf 127.0.0.1 mit Port 3283. Vor dem Test neu bauen. Chromium und WebKit werden benötigt. Details im README.
