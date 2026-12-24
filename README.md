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

- Die Website bildet die App 8.0.1 ab. `src/lib/appRelease.ts` enthält den geprüften Versionsstand und die drei Schnellstartvorlagen. Startseite, strukturierte Daten und Chipratgeber verwenden diese Werte. Bei einem neuen Release zuerst die veröffentlichte Version prüfen und die Inhalte mit dem Handbuch in beiden Sprachen abgleichen.
- Die 22 Aufnahmen in `public/screenshots` zeigen die App in Deutsch und Englisch mit erfundenen Spielnamen. Einrichtung, TV-Wertung, Heads-up-Baum und Chipkoffer stammen aus lokalen Browserläufen mit 8.0.0. Die unveränderten Ansichten des klassischen Turniers und der Beispielliga wurden aus dem vorherigen Stand beibehalten. Die Geräteansichten verwenden den lokalen Testtransport der App in isolierten Browserprofilen. Die Betragsanzeige wurde ausgeblendet. Galerie und App-Header verwenden dasselbe Berg-Pik wie die Website. Website-Kopfzeile und Open-Graph-Bilder teilen die Vorlage `src/components/BrandMark.tsx`.
- Titelmotiv und Ratgeberfoto sind KI-generierte Illustrationen. Die Demo liegt als HTML über dem Tablet in `public/table-night.webp`. Bei einem Bildwechsel die Position in `src/app/globals.css` anpassen. Die Bildschirmfotos in der Galerie können mit Tastatur und Touch vergrößert werden.
- `src/lib/features.ts` enthält die sechs Funktionsseiten und Alternativtexte. Die Anleitung unter `/features/spielabend` führt in acht Schritten von der Einladung bis zur Liga. Die sieben Blogartikel liegen in `src/app/blog`. Deutsch und Englisch teilen sich URLs. Unterstützung, Fehleransichten, Impressum und Datenschutz nutzen denselben Sprachschalter. Die englischen Rechtstexte sind Übersetzungen zur Information. Der Button „Read the German original“ in `LegalPage` schaltet auf den deutschen Originaltext zurück. Bei Änderungen beide Sprachfassungen und die verlinkten Quellen abgleichen.
- `src/lib/support.ts` steuert die freiwillige Unterstützung. Buy Me a Coffee ist aktiv. Der beendete PayPal-Pool ist ausgeblendet. Für eine Reaktivierung zuerst die Zielseite auf eine offene Beitragsmöglichkeit prüfen und den neuen Link unter `SUPPORT_LINKS.paypal` eintragen. Der HTTP-Status allein genügt nicht. Die Website verarbeitet keine Zahlungen.
- Die Sitemap enthält 18 öffentliche URLs. Die Startseite hat ein eigenes Vorschaubild, Unterseiten verwenden `subpageMeta` und die Route `/og` in der regulären Node.js-Laufzeit.

## Prüfung vor der Veröffentlichung

```bash
cd "$HOME/Claudeprojekte/7mountain-poker-website"
npm run lint
npm run build
npx playwright test --workers=3
```

Die Tests starten den Build auf Port 3283 und prüfen per Chromium und WebKit die Seiten der Sitemap, Canonicals, horizontale Überläufe, Sprachwechsel, Open-Graph-Vorschau, Demo, Galerie, Spielabend-Anleitung, Supportlinks, deutsche Originaltexte und englische Übersetzungen, Fehleranzeige und Wiederholung. Vercel veröffentlicht Änderungen am Branch `main`.

[Kontakt](mailto:sevenmountainpoker@icloud.com)
