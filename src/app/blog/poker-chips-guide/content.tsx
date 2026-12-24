"use client";
import { presets } from "@/lib/appRelease";
import Link from "next/link";
import { useLocale } from "@/hooks/useLocale";
import SubpageHeader from "@/components/SubpageHeader";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

const t = {
  de: {
    breadcrumb: "Poker Chips Guide",
    tag1: "Equipment",
    tag2: "Chips",
    tag3: "Anfänger",
    title: "Poker Chips Guide: Werte, Farben & Color-Up",
    meta: "22. März 2026 · 9 Min Lesezeit",
    intro:
      "Die richtigen Chips machen den Unterschied zwischen einem professionellen Poker-Erlebnis und einer chaotischen Zettelwirtschaft. Dieser Guide erklärt alles: Standard-Farben, Werte-Verteilung, wie viele Chips du brauchst und wann du ein Color-Up durchführen solltest.",
    h2Colors: "Standard Chip-Farben und Werte",
    colorsIntro:
      "Es gibt keinen offiziellen Standard, aber diese Farbzuordnung hat sich bei Home Games durchgesetzt:",
    thColor: "Farbe",
    thValue: "Üblicher Wert",
    thUsage: "Verwendung",
    cWhite: "Weiß",
    cWhiteVal: "25 / 1",
    cWhiteUse: "Niedrigster Wert, Start-Blinds",
    cRed: "Rot",
    cRedVal: "100 / 5",
    cRedUse: "Standard-Spielchip",
    cGreen: "Grün",
    cGreenVal: "500 / 25",
    cGreenUse: "Mittlere bis späte Blinds",
    cBlack: "Schwarz",
    cBlackVal: "1.000 / 100",
    cBlackUse: "Hohe Blinds, Deep Stacks",
    cBlue: "Blau",
    cBlueVal: "5.000 / 500",
    cBlueUse: "Spätphase, große Stacks",
    cPurple: "Lila/Violett",
    cPurpleVal: "10.000 / 1.000",
    cPurpleUse: "Nur bei Deep Stack Turnieren",
    h2HowMany: "Wie viele Chips pro Spieler?",
    howManyIntro:
      "Hier sind drei mögliche Verteilungen für die Schnellstartvorlagen der App. Die Startwerte entsprechen den Vorlagen. Farben und Stückelung kannst du an deinen Koffer anpassen.",
    chips: "Chips",
    thSetupColor: "Farbe",
    thSetupValue: "Wert",
    thSetupCount: "Anzahl",
    thSetupSum: "Summe",
    sWhite: "Weiß",
    sRed: "Rot",
    sGreen: "Grün",
    sBlack: "Schwarz",
    sBlue: "Blau",
    sTotal: "Gesamt",
    h2Total: "Wie viele Chips insgesamt kaufen?",
    totalIntro: "Die Formel ist einfach:",
    totalFormula: "Chips gesamt = (Spieler × Chips pro Spieler) + 20% Reserve",
    totalExample:
      "Im Standard-Turnier brauchen acht Spieler je 30 Chips. Das ergibt 240 Chips am Tisch und mit 20 % Reserve insgesamt ",
    totalExampleStrong: "288 Chips",
    totalExample2:
      ". Prüfe vorab, ob dein Koffer von jedem Wert genug Chips enthält.",
    totalReserveLabel: "Reserve brauchst du für:",
    totalReserve:
      " Rebuys, Color-Ups (größere Chips einwechseln) und den einen Spieler, der seine Chips unter der Couch verliert.",
    h2ColorUp: "Color-Up: Wann und wie?",
    colorUpIntro1: "Ein ",
    colorUpStrong: "Color-Up",
    colorUpIntro2:
      ' (auch \u201EChip Race\u201C) entfernt die kleinste Chip-Denomination aus dem Spiel, wenn sie nicht mehr benötigt wird. Das hält den Tisch übersichtlich und sorgt dafür, dass Spieler nicht mit Bergen kleiner Chips hantieren.',
    h3When: "Wann color-uppen?",
    whenText1: "Nimm einen Chipwert erst aus dem Spiel, wenn ",
    whenStrong: "alle kommenden Blinds und Antes",
    whenText2: " mit den übrigen Chips bezahlt werden können. Für 150/300 brauchst du bei einer kleinsten Stückelung von 100 noch die 25er. Die Tabelle zeigt Beispiele unter der Voraussetzung, dass auch alle späteren Beträge passen.",
    thCuColor: "Chip-Farbe",
    thCuValue: "Wert",
    thCuBlinds: "Beispiel für Blinds",
    cuWhite: "Weiß",
    cuRed: "Rot",
    cuGreen: "Grün",
    h3How: "Wie funktioniert das Color-Up?",
    cuStep1Label: "Pausen nutzen",
    cuStep1: "Color-Ups am besten in einer Turnierpause durchführen.",
    cuStep2Label: "Aufrunden",
    cuStep2:
      "Ungerade Restchips werden aufgerundet. Hat ein Spieler 3 weiße 25er (= 75), bekommt er einen roten 100er.",
    cuStep3Label: "Chip Race (optional)",
    cuStep3:
      "Bei professionellen Turnieren: Ungerade Chips werden per Chip Race (Kartenziehen) verteilt. Für Home Games ist Aufrunden einfacher.",
    cuStep4Label: "Einsammeln",
    cuStep4:
      "Alle entfernten Chips werden eingesammelt und zurück in die Reserve gelegt.",
    cuTipLabel: "💡 Timer-Tipp",
    cuTip1: "Der ",
    cuTipLink: "7Mountain Poker Timer",
    cuTip2:
      " erinnert dich an geplante Chipwechsel. Lege die Stückelung im Setup fest, plane die Wechsel für die Pausen und aktiviere bei Bedarf die Sprachansagen.",
    h2Quality: "Chip-Qualität: Plastik vs. Clay",
    qualityIntro: "Es gibt drei Qualitätsstufen:",
    qPlasticTitle: "Plastik",
    qPlasticPrice: "ab 200 Chips",
    qPlastic:
      "Leicht, rutschen leicht, klingen billig. Für den Anfang okay, aber kein Casino-Feeling.",
    qCompositeTitle: "Composite / ABS",
    qCompositePrice: "ab 200 Chips",
    qComposite:
      "Guter Kompromiss: angenehmes Gewicht (11–14g), griffige Oberfläche, ordentliches Feeling. ",
    qCompositeStrong: "Empfehlung für Home Games.",
    qClayTitle: "Clay / Keramik",
    qClayPrice: "ab 200 Chips",
    qCite:
      "Casino-Qualität: perfektes Gewicht, Griffigkeit und Sound. Für Enthusiasten und Liga-Spieler.",
    h2Mistakes: "Häufige Fehler beim Chip-Setup",
    err1Title: "❌ Zu wenige Farben",
    err1: "Mit nur 2 Farben wird es spätestens bei Blinds über 500 unübersichtlich. Mindestens 3, besser 4–5 Farben.",
    err2Title: "❌ Blinds passen nicht zu Chips",
    err2: "Wenn dein kleinstes Chip 100 wert ist, können deine Start-Blinds nicht 25/50 sein. Chips und Blindstruktur müssen zusammenpassen.",
    err3Title: "❌ Color-Up vergessen",
    err3: "Ohne Color-Up stapeln sich kleine Chips zu Bergen. Das verlangsamt das Spiel und führt zu Fehlern beim Zählen.",
    ctaTitle: "Chip-Management im Timer",
    ctaDesc:
      "Definiere Chipwerte, erhalte automatische Color-Up-Erinnerungen und Kompatibilitätswarnungen.",
    ctaButton: "Timer öffnen",
    prevArticle: "Vorheriger Artikel",
    nextArticle: "Nächster Artikel",
  },
  en: {
    breadcrumb: "Poker Chips Guide",
    tag1: "Equipment",
    tag2: "Chips",
    tag3: "Beginner",
    title: "Poker Chips Guide: Values, Colors & Color-Up",
    meta: "March 22, 2026 · 9 min read",
    intro:
      "The right chips make the difference between a professional poker experience and a chaotic mess of IOUs. This guide covers everything: standard colors, value distribution, how many chips you need, and when to perform a color-up.",
    h2Colors: "Standard Chip Colors and Values",
    colorsIntro:
      "There is no official standard, but this color assignment has become the norm for home games:",
    thColor: "Color",
    thValue: "Common Value",
    thUsage: "Usage",
    cWhite: "White",
    cWhiteVal: "25 / 1",
    cWhiteUse: "Lowest value, starting blinds",
    cRed: "Red",
    cRedVal: "100 / 5",
    cRedUse: "Standard playing chip",
    cGreen: "Green",
    cGreenVal: "500 / 25",
    cGreenUse: "Mid to late blinds",
    cBlack: "Black",
    cBlackVal: "1,000 / 100",
    cBlackUse: "High blinds, deep stacks",
    cBlue: "Blue",
    cBlueVal: "5,000 / 500",
    cBlueUse: "Late stage, large stacks",
    cPurple: "Purple",
    cPurpleVal: "10,000 / 1,000",
    cPurpleUse: "Deep stack tournaments only",
    h2HowMany: "How Many Chips per Player?",
    howManyIntro:
      "Here are three ways to distribute chips for the app’s Quick Start presets. The totals match the presets. Adjust colours and denominations to suit your chip set.",
    chips: "chips",
    thSetupColor: "Color",
    thSetupValue: "Value",
    thSetupCount: "Count",
    thSetupSum: "Total",
    sWhite: "White",
    sRed: "Red",
    sGreen: "Green",
    sBlack: "Black",
    sBlue: "Blue",
    sTotal: "Total",
    h2Total: "How Many Chips to Buy in Total?",
    totalIntro: "The formula is simple:",
    totalFormula: "Total chips = (Players × Chips per player) + 20% reserve",
    totalExample:
      "Eight players with 30 chips each in a Standard game use 240 chips at the table. With a 20% reserve you need ",
    totalExampleStrong: "288 chips",
    totalExample2:
      ". Check that your set includes enough of each denomination.",
    totalReserveLabel: "You need the reserve for:",
    totalReserve:
      " Rebuys, color-ups (exchanging for larger chips), and that one player who loses their chips under the couch.",
    h2ColorUp: "Color-Up: When and How?",
    colorUpIntro1: "A ",
    colorUpStrong: "color-up",
    colorUpIntro2:
      " (also called \"chip race\") removes the smallest chip denomination from play when it's no longer needed. This keeps the table tidy and prevents players from handling mountains of small chips.",
    h3When: "When to Color Up?",
    whenText1: "Remove a denomination only when you can pay ",
    whenStrong: "all upcoming blinds and antes",
    whenText2: " with the remaining chips. If your next smallest chip is 100, you still need 25s for 150/300. The examples below assume all later amounts also work.",
    thCuColor: "Chip Color",
    thCuValue: "Value",
    thCuBlinds: "Example blinds",
    cuWhite: "White",
    cuRed: "Red",
    cuGreen: "Green",
    h3How: "How Does the Color-Up Work?",
    cuStep1Label: "Use breaks",
    cuStep1: "Color-ups are best done during a tournament break.",
    cuStep2Label: "Round up",
    cuStep2:
      "Odd remaining chips are rounded up. If a player has 3 white 25-chips (= 75), they get one red 100-chip.",
    cuStep3Label: "Chip race (optional)",
    cuStep3:
      "In professional tournaments: Odd chips are distributed via chip race (drawing cards). For home games, rounding up is simpler.",
    cuStep4Label: "Collect",
    cuStep4:
      "All removed chips are collected and returned to the reserve.",
    cuTipLabel: "💡 Timer Tip",
    cuTip1: "The ",
    cuTipLink: "7Mountain Poker Timer",
    cuTip2:
      " reminds you about scheduled colour-ups. Set your denominations, schedule chip changes during breaks and enable voice announcements if needed.",
    h2Quality: "Chip Quality: Plastic vs. Clay",
    qualityIntro: "There are three quality tiers:",
    qPlasticTitle: "Plastic",
    qPlasticPrice: "from 200 chips",
    qPlastic:
      "Lightweight, slippery, cheap-sounding. Fine for getting started, but no casino feel.",
    qCompositeTitle: "Composite / ABS",
    qCompositePrice: "from 200 chips",
    qComposite:
      "Good compromise: comfortable weight (11–14g), textured surface, solid feel. ",
    qCompositeStrong: "Recommended for home games.",
    qClayTitle: "Clay / Ceramic",
    qClayPrice: "from 200 chips",
    qCite:
      "Casino quality: perfect weight, grip, and sound. For enthusiasts and league players.",
    h2Mistakes: "Common Chip Setup Mistakes",
    err1Title: "❌ Too few colors",
    err1: "With only 2 colors, things get confusing once blinds exceed 500. Use at least 3, ideally 4–5 colors.",
    err2Title: "❌ Blinds don't match chips",
    err2: "If your smallest chip is worth 100, your starting blinds can't be 25/50. Chips and blind structure must align.",
    err3Title: "❌ Forgetting the color-up",
    err3: "Without color-ups, small chips pile up into mountains. This slows down play and leads to counting errors.",
    ctaTitle: "Chip Management in the Timer",
    ctaDesc:
      "Define chip values, get automatic color-up reminders and compatibility warnings.",
    ctaButton: "Open Timer",
    prevArticle: "Previous article",
    nextArticle: "Next article",
  },
};

export default function PokerChipsGuideContent() {
  const { locale } = useLocale();
  const c = t[locale];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SubpageHeader
        locale={locale}
        backHref="/blog"
        backLabel={{ de: "← Blog", en: "← Blog" }}
      />

      <BreadcrumbJsonLd
        items={[
          { name: "Blog", href: "/blog" },
          { name: c.breadcrumb, href: "/blog/poker-chips-guide" },
        ]}
      />
      <main><article className="mx-auto max-w-3xl px-4 pt-6 pb-16">
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="rounded-full bg-emerald/10 border border-emerald/20 px-3 py-0.5 text-xs text-emerald">
            {c.tag1}
          </span>
          <span className="rounded-full bg-emerald/10 border border-emerald/20 px-3 py-0.5 text-xs text-emerald">
            {c.tag2}
          </span>
          <span className="rounded-full bg-emerald/10 border border-emerald/20 px-3 py-0.5 text-xs text-emerald">
            {c.tag3}
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground leading-tight">
          {c.title}
        </h1>
        <p className="mt-4 text-muted">{c.meta}</p>

        <div className="mt-12 space-y-8">
          <p className="text-lg text-muted leading-relaxed">{c.intro}</p>
          <aside className="mt-6 border-l-2 border-emerald pl-5">
            <p className="leading-relaxed text-foreground/90">
              {locale === "de"
                ? "Vergleiche die Beispielstacks mit deinem eigenen Vorrat. Öffne im Spielabend „Mehr Funktionen“ und „Chipkoffer“. Erfasse Werte und Stückzahlen. Gib die Personenzahl, zusätzliche Einstiege und den Startstack ein. Prüfe auch die Reserve für den ersten Chipwechsel."
                : "Compare the examples with your own set. In Game night, open More tools and Chip case. Enter chip values and counts, player count, extra entries and starting stack. Check that you have enough chips for the first colour-up."}
            </p>
            <Link className="more mt-2" href="/features/spielabend">
              {locale === "de" ? "Spielabend Schritt für Schritt" : "Game night step by step"} →
            </Link>
          </aside>

          <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">
            {c.h2Colors}
          </h2>
          <p className="text-muted leading-relaxed">{c.colorsIntro}</p>
          <div className="rounded-xl border border-border/50 bg-surface/40 p-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-muted">
                  <th className="pb-2">{c.thColor}</th>
                  <th className="pb-2">{c.thValue}</th>
                  <th className="pb-2">{c.thUsage}</th>
                </tr>
              </thead>
              <tbody className="text-muted">
                <tr className="border-b border-border/20">
                  <td className="py-2">
                    <span className="inline-block w-4 h-4 rounded-full bg-white border border-gray-300 mr-2 align-middle"></span>{" "}
                    {c.cWhite}
                  </td>
                  <td>{c.cWhiteVal}</td>
                  <td>{c.cWhiteUse}</td>
                </tr>
                <tr className="border-b border-border/20">
                  <td className="py-2">
                    <span className="inline-block w-4 h-4 rounded-full bg-red-500 mr-2 align-middle"></span>{" "}
                    {c.cRed}
                  </td>
                  <td>{c.cRedVal}</td>
                  <td>{c.cRedUse}</td>
                </tr>
                <tr className="border-b border-border/20">
                  <td className="py-2">
                    <span className="inline-block w-4 h-4 rounded-full bg-green-500 mr-2 align-middle"></span>{" "}
                    {c.cGreen}
                  </td>
                  <td>{c.cGreenVal}</td>
                  <td>{c.cGreenUse}</td>
                </tr>
                <tr className="border-b border-border/20">
                  <td className="py-2">
                    <span className="inline-block w-4 h-4 rounded-full bg-gray-900 mr-2 align-middle"></span>{" "}
                    {c.cBlack}
                  </td>
                  <td>{c.cBlackVal}</td>
                  <td>{c.cBlackUse}</td>
                </tr>
                <tr className="border-b border-border/20">
                  <td className="py-2">
                    <span className="inline-block w-4 h-4 rounded-full bg-blue-500 mr-2 align-middle"></span>{" "}
                    {c.cBlue}
                  </td>
                  <td>{c.cBlueVal}</td>
                  <td>{c.cBlueUse}</td>
                </tr>
                <tr>
                  <td className="py-2">
                    <span className="inline-block w-4 h-4 rounded-full bg-purple-500 mr-2 align-middle"></span>{" "}
                    {c.cPurple}
                  </td>
                  <td>{c.cPurpleVal}</td>
                  <td>{c.cPurpleUse}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">
            {c.h2HowMany}
          </h2>
          <p className="text-muted leading-relaxed">{c.howManyIntro}</p>

          {presets.map(({ name, chips }) => {
            const rows = [
              { colour: c.sWhite, value: 25, count: 8 },
              { colour: c.sRed, value: 100, count: 8 },
              { colour: c.sGreen, value: 500, count: 6 },
              { colour: c.sBlack, value: 1000, count: 6 },
              { colour: c.sBlue, value: 5000, count: (chips - 10000) / 5000 },
            ].filter((row) => row.count > 0);
            return (
              <section key={name}>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {name} · {chips.toLocaleString(locale)} {c.chips}
                </h3>
                <div className="rounded-xl border border-border/50 bg-surface/40 p-4">
                  <table className="w-full text-sm tabular-nums">
                    <thead>
                      <tr className="text-left text-muted">
                        <th className="pb-2">{c.thSetupColor}</th>
                        <th className="pb-2">{c.thSetupValue}</th>
                        <th className="pb-2">{c.thSetupCount}</th>
                        <th className="pb-2">{c.thSetupSum}</th>
                      </tr>
                    </thead>
                    <tbody className="text-muted">
                      {rows.map(({ colour, count, value }) => (
                        <tr key={value}>
                          <td className="py-1">{colour}</td>
                          <td>{value.toLocaleString(locale)}</td>
                          <td>{count}</td>
                          <td>{(count * value).toLocaleString(locale)}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="border-t border-border font-semibold text-foreground">
                      <tr>
                        <th className="py-1 text-left" colSpan={2}>{c.sTotal}</th>
                        <td>{rows.reduce((sum, row) => sum + row.count, 0)}</td>
                        <td>{rows.reduce((sum, row) => sum + row.count * row.value, 0).toLocaleString(locale)}</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </section>
            );
          })}

          <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">
            {c.h2Total}
          </h2>
          <p className="text-muted leading-relaxed">{c.totalIntro}</p>
          <div className="rounded-xl border border-emerald/20 bg-emerald/5 p-6 text-center">
            <p className="text-lg font-mono text-foreground">
              {c.totalFormula}
            </p>
          </div>
          <p className="text-muted leading-relaxed mt-4">
            {c.totalExample}
            <strong className="text-foreground">
              {c.totalExampleStrong}
            </strong>
            {c.totalExample2}
          </p>
          <p className="text-muted leading-relaxed">
            <strong className="text-foreground">
              {c.totalReserveLabel}
            </strong>
            {c.totalReserve}
          </p>

          <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">
            {c.h2ColorUp}
          </h2>
          <p className="text-muted leading-relaxed">
            {c.colorUpIntro1}
            <strong className="text-foreground">{c.colorUpStrong}</strong>
            {c.colorUpIntro2}
          </p>

          <h3 className="text-xl font-bold text-foreground mt-8 mb-3">
            {c.h3When}
          </h3>
          <p className="text-muted leading-relaxed">
            {c.whenText1}
            <strong className="text-foreground">{c.whenStrong}</strong>
            {c.whenText2}
          </p>
          <div className="rounded-xl border border-border/50 bg-surface/40 p-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-muted">
                  <th className="pb-2">{c.thCuColor}</th>
                  <th className="pb-2">{c.thCuValue}</th>
                  <th className="pb-2">{c.thCuBlinds}</th>
                </tr>
              </thead>
              <tbody className="text-muted">
                <tr className="border-b border-border/20">
                  <td className="py-1">{c.cuWhite}</td>
                  <td>25</td>
                  <td>200/400</td>
                </tr>
                <tr className="border-b border-border/20">
                  <td className="py-1">{c.cuRed}</td>
                  <td>100</td>
                  <td>500/{(1000).toLocaleString(locale)}</td>
                </tr>
                <tr>
                  <td className="py-1">{c.cuGreen}</td>
                  <td>500</td>
                  <td>{(2000).toLocaleString(locale)}/{(4000).toLocaleString(locale)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-xl font-bold text-foreground mt-8 mb-3">
            {c.h3How}
          </h3>
          <ol className="space-y-2 text-muted list-decimal list-inside">
            <li>
              <strong className="text-foreground">{c.cuStep1Label}</strong> —{" "}
              {c.cuStep1}
            </li>
            <li>
              <strong className="text-foreground">{c.cuStep2Label}</strong> —{" "}
              {c.cuStep2}
            </li>
            <li>
              <strong className="text-foreground">{c.cuStep3Label}</strong> —{" "}
              {c.cuStep3}
            </li>
            <li>
              <strong className="text-foreground">{c.cuStep4Label}</strong> —{" "}
              {c.cuStep4}
            </li>
          </ol>

          <div className="rounded-xl border border-emerald/20 bg-emerald/5 p-6 mt-4">
            <p className="text-sm text-emerald font-semibold mb-2">
              {c.cuTipLabel}
            </p>
            <p className="text-sm text-muted">
              {c.cuTip1}
              <Link
                href="https://7mountainpoker.vercel.app"
                className="text-emerald hover:underline"
              >
                {c.cuTipLink}
              </Link>
              {c.cuTip2}
            </p>
          </div>

          <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">
            {c.h2Quality}
          </h2>
          <p className="text-muted leading-relaxed">{c.qualityIntro}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl border border-border/50 bg-surface/40 p-4">
              <h4 className="font-bold text-foreground mb-2">
                {c.qPlasticTitle}
              </h4>
              <p className="text-xs text-muted mb-2">{c.qPlasticPrice}</p>
              <p className="text-sm text-muted">{c.qPlastic}</p>
            </div>
            <div className="rounded-xl border border-emerald/30 bg-surface/40 p-4">
              <h4 className="font-bold text-emerald mb-2">
                {c.qCompositeTitle}
              </h4>
              <p className="text-xs text-muted mb-2">
                {c.qCompositePrice}
              </p>
              <p className="text-sm text-muted">
                {c.qComposite}
                <strong className="text-foreground">
                  {c.qCompositeStrong}
                </strong>
              </p>
            </div>
            <div className="rounded-xl border border-border/50 bg-surface/40 p-4">
              <h4 className="font-bold text-foreground mb-2">
                {c.qClayTitle}
              </h4>
              <p className="text-xs text-muted mb-2">{c.qClayPrice}</p>
              <p className="text-sm text-muted">{c.qCite}</p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">
            {c.h2Mistakes}
          </h2>
          <div className="space-y-4">
            <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-5">
              <p className="text-sm font-semibold text-red-400 mb-1">
                {c.err1Title}
              </p>
              <p className="text-sm text-muted">{c.err1}</p>
            </div>
            <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-5">
              <p className="text-sm font-semibold text-red-400 mb-1">
                {c.err2Title}
              </p>
              <p className="text-sm text-muted">{c.err2}</p>
            </div>
            <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-5">
              <p className="text-sm font-semibold text-red-400 mb-1">
                {c.err3Title}
              </p>
              <p className="text-sm text-muted">{c.err3}</p>
            </div>
          </div>

          <div className="mt-12 rounded-2xl border border-emerald/20 bg-gradient-to-br from-emerald/10 to-transparent p-8 text-center">
            <h3 className="text-xl font-bold text-foreground mb-2">
              {c.ctaTitle}
            </h3>
            <p className="text-muted mb-6">{c.ctaDesc}</p>
            <a
              href="https://7mountainpoker.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="action"
            >
              <span>▶</span> {c.ctaButton}
            </a>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border/50 flex items-center justify-between">
          <Link
            href="/blog/icm-erklaert"
            className="inline-flex items-center gap-2 text-emerald hover:underline font-semibold"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M10 4l-4 4 4 4" />
            </svg>
            {c.prevArticle}
          </Link>
          <Link
            href="/blog/multi-table-turnier"
            className="inline-flex items-center gap-2 text-emerald hover:underline font-semibold"
          >
            {c.nextArticle}
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M6 4l4 4-4 4" />
            </svg>
          </Link>
        </div>
      </article></main>
    </div>
  );
}
