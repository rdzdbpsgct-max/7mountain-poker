"use client";

import Link from "next/link";
import { useLocale } from "@/hooks/useLocale";
import SubpageHeader from "@/components/SubpageHeader";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

const t = {
  de: {
    tag1: "Vergleich",
    tag2: "Apps",
    title: "Poker Timer App Vergleich 2026",
    meta: "Aktualisiert im Dezember 2026 · 3 Min Lesezeit",
    intro:
      "Wie lässt sich die Uhr auf dem Fernseher zeigen? Kann ich meine Liga verwalten? Hier vergleichen wir 7Mountain Poker mit Blinds Are Up! für Android und Poker Timer Pro – Blinds Clock für das iPhone. Die Angaben zu den beiden Store-Apps stammen aus den unten verlinkten Produktbeschreibungen.",
    h2_must: "Was ein guter Poker Timer können muss",
    pMust: "Mindestens sollte jede Timer-App diese Basisfunktionen bieten:",
    must1: "Konfigurierbarer Countdown mit Blind-Levels",
    must2: "Automatische Level-Erhöhung",
    must3: "Pausen-Management",
    must4: "Akustische Signale bei Level-Wechsel",
    must5: "Spielerverwaltung",
    pBeyond: (
      <>
        Die Frage ist: Was bieten die Apps <em>darüber hinaus</em>?
      </>
    ),
    h2_compare: "Der Vergleich",
    thFeature: "Feature",
    th7M: "7Mountain",
    thBlinds: "Blinds Are Up!",
    thPTP: "Poker Timer Pro",
    rows: [
      ["Zugang", "Kostenlos ohne Konto", "Werbung und In-App-Käufe", "Kostenlos mit In-App-Käufen"],
      ["Plattform", "Browser und PWA", "Android", "iPhone"],
      ["TV", "Vier Turnierlayouts und Spielabend-Profile", "Übertragung der Blindanzeige", "TV-Anzeige mit Premium"],
      ["Planung", "Tempi, Zieldauer und Spielabend mit Chipkoffer", "Blindplan und Sitzverteilung", "Assistent mit Chipverteilung"],
      ["Auswertung", "Abendwertung, Liga, Saisonvergleich und ICM", "Liga und CSV-Export", "Verlauf und Statistik mit Premium"],
    ],
    h2_7m: "7Mountain Poker für Browser und TV",
    p7m: "Die Uhr und das lokale TV-Fenster funktionieren nach der Einrichtung offline. Prüfe vorab unter „Datensicherung“ den lokalen Betrieb und lade das Sprachpaket. Für die Kopplung weiterer Geräte und den Zuschauerlink brauchst du Internet.",
    feat1: (
      <>
        <Link href="/features/tv-modus" className="text-emerald hover:underline">
          4 TV-Display-Layouts
        </Link>{" "}
        mit bis zu zehn wechselnden Ansichten
      </>
    ),
    feat2: (
      <>
        <Link href="/features/fernbedienung" className="text-emerald hover:underline">
          Smartphone-Fernbedienung
        </Link>{" "}
        per QR-Code und Codevergleich
      </>
    ),
    feat3: "Sprachansagen für Level, Pausen und Countdown (DE + EN)",
    feat4: (
      <>
        <Link href="/features/liga" className="text-emerald hover:underline">
          Komplettes Liga-System
        </Link>{" "}
        mit Saisonvergleich und direkten Duellen
      </>
    ),
    feat5: (
      <>
        <Link href="/features/icm-rechner" className="text-emerald hover:underline">
          ICM-Rechner
        </Link>{" "}
        für faire Deal-Verhandlungen
      </>
    ),
    feat6: (
      <>
        <Link href="/features/blindstruktur" className="text-emerald hover:underline">
          Blindstruktur-Generator
        </Link>{" "}
        mit 3 Geschwindigkeiten
      </>
    ),
    h2_blinds: "Blinds Are Up! für Android",
    pBlinds: "Die Android-App verwaltet Spielerdaten, Sitzplätze und Ligen. Du kannst Spielerdaten und Ligawertungen als CSV übertragen und die Blindanzeige separat auf einen Fernseher streamen.",
    h2_ptp: "Poker Timer Pro für das iPhone",
    pPtp: "Der Assistent schlägt anhand der Spielerzahl, Dauer und vorhandenen Chips einen Blindplan vor. Laut App Store sind die TV-Anzeige und der Verlauf mit Statistiken Teil von Premium.",
    h2_conclusion: "Welche App passt zu eurer Runde?",
    pConclusion: "Wenn du den Timer im Browser vom Tisch aus steuern möchtest, probiere die Smartphone-Fernbedienung von 7Mountain Poker. Für eine Android-Liga lohnt ein Blick auf Blinds Are Up! Auf dem iPhone bietet Poker Timer Pro einen Assistenten für die Chipverteilung.",
    ctaTitle: "Selbst überzeugen",
    ctaSub: "Kostenlos, ohne Anmeldung, sofort einsatzbereit.",
    ctaButton: "7Mountain Poker starten",
    prevArticle: "Vorheriger Artikel",
    nextArticle: "Nächster Artikel",
  },
  en: {
    tag1: "Comparison",
    tag2: "Apps",
    title: "Poker Timer App Comparison 2026",
    meta: "Updated December 2026 · 3 min read",
    intro:
      "Can you show the clock on TV or track a league? We compare 7Mountain Poker with Blinds Are Up! for Android and Poker Timer Pro – Blinds Clock for iPhone. The details for the two store apps come from the product listings linked below.",
    h2_must: "What a Good Poker Timer Needs",
    pMust: "At minimum, every timer app should offer these basic features:",
    must1: "Configurable countdown with blind levels",
    must2: "Automatic level progression",
    must3: "Break management",
    must4: "Audio alerts on level changes",
    must5: "Player management",
    pBeyond: (
      <>
        The question is: What do the apps offer <em>beyond that</em>?
      </>
    ),
    h2_compare: "The Comparison",
    thFeature: "Feature",
    th7M: "7Mountain",
    thBlinds: "Blinds Are Up!",
    thPTP: "Poker Timer Pro",
    rows: [
      ["Access", "Free, no account", "Ads and in-app purchases", "Free with in-app purchases"],
      ["Platform", "Browser and PWA", "Android", "iPhone"],
      ["TV", "Four tournament layouts and game night profiles", "Cast the blinds display", "TV display with Premium"],
      ["Setup", "Speeds, target duration and game night chip case", "Blind schedule and seating", "Wizard with chip distribution"],
      ["Results", "Game night scores, league, season comparison and ICM", "League and CSV export", "History and stats with Premium"],
    ],
    h2_7m: "7Mountain Poker for browsers and TV",
    p7m: "The clock and local TV window work offline after setup. Before game night, select Check local services under Data backup and download the voice pack. Pairing other devices and sharing the spectator link require internet access.",
    feat1: (
      <>
        <Link href="/features/tv-modus" className="text-emerald hover:underline">
          4 TV display layouts
        </Link>{" "}
        with up to ten rotating views
      </>
    ),
    feat2: (
      <>
        <Link href="/features/fernbedienung" className="text-emerald hover:underline">
          Smartphone remote control
        </Link>{" "}
        via QR code and host approval
      </>
    ),
    feat3: "Voice announcements for levels, breaks and countdowns (DE + EN)",
    feat4: (
      <>
        <Link href="/features/liga" className="text-emerald hover:underline">
          Complete league system
        </Link>{" "}
        with season comparison and head-to-head stats
      </>
    ),
    feat5: (
      <>
        <Link href="/features/icm-rechner" className="text-emerald hover:underline">
          ICM calculator
        </Link>{" "}
        for fair deal negotiations
      </>
    ),
    feat6: (
      <>
        <Link href="/features/blindstruktur" className="text-emerald hover:underline">
          Blind structure generator
        </Link>{" "}
        with 3 speeds
      </>
    ),
    h2_blinds: "Blinds Are Up! for Android",
    pBlinds: "This Android app manages player records, seating and leagues. You can transfer player and league data via CSV and cast the blinds display separately to your TV.",
    h2_ptp: "Poker Timer Pro for iPhone",
    pPtp: "The wizard builds a blind schedule based on player count, available time and your chip set. The App Store listing includes the TV display, history and statistics in Premium.",
    h2_conclusion: "Which app suits your group?",
    pConclusion: "To control a browser timer from your seat, try the 7Mountain Poker phone remote. For league play on Android, consider Blinds Are Up! On iPhone, Poker Timer Pro offers a wizard for chip distribution.",
    ctaTitle: "See for yourself",
    ctaSub: "Free, no sign-up, ready to use instantly.",
    ctaButton: "Launch 7Mountain Poker",
    prevArticle: "Previous article",
    nextArticle: "Next article",
  },
};

export default function PokerTimerVergleichContent() {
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
          { name: "Poker Timer Vergleich", href: "/blog/poker-timer-vergleich" },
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
                ? "Bei 7Mountain Poker führt der „Sofort-Timer“ direkt zur Uhr. Für mehrere Runden am selben Abend kannst du im „Spielabend“ die Gästeliste behalten und Punkte für Einzelpersonen und Teams sammeln."
                : "In 7Mountain Poker, Instant clock takes you straight to the timer. To play several rounds in one evening, use Game night to keep the guest list and track individual and team scores."}
            </p>
            <Link className="more mt-2" href="/features/spielabend">
              {locale === "de" ? "Spielabend Schritt für Schritt" : "Game night step by step"} →
            </Link>
          </aside>

          <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">{c.h2_must}</h2>
          <p className="text-muted leading-relaxed">{c.pMust}</p>
          <ul className="space-y-2 text-muted">
            <li className="flex items-start gap-2">
              <span className="text-emerald">&#x2713;</span> {c.must1}
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald">&#x2713;</span> {c.must2}
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald">&#x2713;</span> {c.must3}
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald">&#x2713;</span> {c.must4}
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald">&#x2713;</span> {c.must5}
            </li>
          </ul>
          <p className="text-muted leading-relaxed">{c.pBeyond}</p>

          <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">{c.h2_compare}</h2>

          <div className="rounded-xl border border-border/50 bg-surface/40 overflow-x-auto">
            <table className="w-full min-w-[35rem] text-sm">
              <thead>
                <tr className="text-left text-muted border-b border-border/30">
                  <th className="p-3">{c.thFeature}</th>
                  <th className="p-3 text-emerald">{c.th7M}</th>
                  <th className="p-3">{c.thBlinds}</th>
                  <th className="p-3">{c.thPTP}</th>
                </tr>
              </thead>
              <tbody className="text-muted">
                {c.rows.map(([label, mountain, blinds, pro]) => (
                  <tr key={label} className="border-b border-border/20 last:border-0">
                    <th scope="row" className="p-3 text-left font-medium text-foreground">{label}</th>
                    <td className="p-3 text-emerald">{mountain}</td>
                    <td className="p-3">{blinds}</td>
                    <td className="p-3">{pro}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">{c.h2_7m}</h2>
          <p className="text-muted leading-relaxed">{c.p7m}</p>
          <ul className="space-y-2 text-muted">
            <li className="flex items-start gap-2">
              <span className="text-emerald">&bull;</span> {c.feat1}
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald">&bull;</span> {c.feat2}
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald">&bull;</span> {c.feat3}
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald">&bull;</span> {c.feat4}
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald">&bull;</span> {c.feat5}
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald">&bull;</span> {c.feat6}
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">{c.h2_blinds}</h2>
          <p className="text-muted leading-relaxed">{c.pBlinds}{" "}
            <a className="text-emerald hover:underline" href="https://play.google.com/store/apps/details?id=com.blindsareup.app">Blinds Are Up! · Google Play</a>
          </p>

          <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">{c.h2_ptp}</h2>
          <p className="text-muted leading-relaxed">{c.pPtp}{" "}
            <a className="text-emerald hover:underline" href="https://apps.apple.com/gb/app/poker-timer-pro-blinds-clock/id6752911992">Poker Timer Pro · App Store</a>
          </p>

          <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">{c.h2_conclusion}</h2>
          <p className="text-muted leading-relaxed">{c.pConclusion}</p>

          <div className="mt-12 rounded-2xl border border-emerald/20 bg-gradient-to-br from-emerald/10 to-transparent p-8 text-center">
            <h3 className="text-xl font-bold text-foreground mb-2">{c.ctaTitle}</h3>
            <p className="text-muted mb-6">{c.ctaSub}</p>
            <a
              href="https://7mountainpoker.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="action"
            >
              <span>&#x25B6;</span> {c.ctaButton}
            </a>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border/50 flex items-center justify-between">
          <Link
            href="/blog/perfekte-blindstruktur"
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
            href="/blog/poker-liga-organisieren"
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
