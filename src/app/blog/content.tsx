"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/hooks/useLocale";
import SubpageHeader from "@/components/SubpageHeader";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

type Article = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
};

const articles: Record<"de" | "en", Article[]> = {
  de: [
    {
      slug: "poker-turnier-planen",
      title: "Poker Turnier planen: Der komplette Guide für 2026",
      excerpt:
        "Plane deinen Pokerabend mit Einladungen, Zusagen und Warteliste. Lege vorab Blinds, Pausen und die passende Wertung fest.",
      date: "22. März 2026",
      readTime: "12 Min",
      tags: ["Planung", "Home Game", "Anfänger"],
    },
    {
      slug: "perfekte-blindstruktur",
      title: "Die perfekte Blindstruktur für Home Games",
      excerpt:
        "Wie du Blindstufen, Pausen und Zielzeit auf die Größe deiner Runde und deine Chips abstimmst.",
      date: "22. März 2026",
      readTime: "8 Min",
      tags: ["Blindstruktur", "Strategie", "Tipps"],
    },
    {
      slug: "poker-timer-vergleich",
      title: "Poker-Timer im Vergleich für Browser, Android und iPhone",
      excerpt:
        "Vergleiche Planung, TV-Anzeige und Wertung bei 7Mountain Poker, Blinds Are Up! und Poker Timer Pro.",
      date: "Dezember 2026",
      readTime: "3 Min",
      tags: ["Vergleich", "Apps", "Tools"],
    },
    {
      slug: "poker-liga-organisieren",
      title: "Poker Liga organisieren: Der komplette Guide",
      excerpt:
        "Lege Punktesystem, Saison und Tiebreaker fest und übernimm abgeschlossene Runden aus einem Spielabend in die Liga.",
      date: "22. März 2026",
      readTime: "13 Min",
      tags: ["Liga", "Organisation", "Fortgeschritten"],
    },
    {
      slug: "icm-erklaert",
      title: "ICM erklärt: Das Independent Chip Model verstehen",
      excerpt:
        "Wie das Independent Chip Model den Wert von Chips bei einem Deal schätzt und warum eine Punkterunde andere Regeln braucht.",
      date: "22. März 2026",
      readTime: "11 Min",
      tags: ["Strategie", "ICM", "Fortgeschritten"],
    },
    {
      slug: "poker-chips-guide",
      title: "Poker Chips Guide: Farben, Werte und Verteilung",
      excerpt:
        "Prüfe deinen Chipkoffer, verteile gleiche Startstacks und plane Reserven. Drei Beispiele zeigen die Stückelung fürs Homegame.",
      date: "22. März 2026",
      readTime: "10 Min",
      tags: ["Equipment", "Chips", "Anfänger"],
    },
    {
      slug: "multi-table-turnier",
      title: "Multi-Table Turniere im Home Game: So funktioniert's",
      excerpt:
        "Verteile bis zu 96 Personen auf Tische, plane den Final Table oder spiele ein Shootout mit einem Finale der Tischsieger.",
      date: "22. März 2026",
      readTime: "12 Min",
      tags: ["Multi-Table", "Organisation", "Fortgeschritten"],
    },
  ],
  en: [
    {
      slug: "poker-turnier-planen",
      title: "Planning a Poker Tournament: The Complete 2026 Guide",
      excerpt:
        "Plan your poker night with invitations, responses and a waiting list. Choose blinds, breaks and a scoring format before play.",
      date: "March 22, 2026",
      readTime: "12 min",
      tags: ["Planning", "Home Game", "Beginner"],
    },
    {
      slug: "perfekte-blindstruktur",
      title: "The Perfect Blind Structure for Home Games",
      excerpt:
        "How to plan blind levels, breaks and a target finish around your group size and chips.",
      date: "March 22, 2026",
      readTime: "8 min",
      tags: ["Blind Structure", "Strategy", "Tips"],
    },
    {
      slug: "poker-timer-vergleich",
      title: "Poker timers compared for browsers, Android and iPhone",
      excerpt:
        "Compare planning, TV displays and scoring in 7Mountain Poker, Blinds Are Up! and Poker Timer Pro.",
      date: "December 2026",
      readTime: "3 min",
      tags: ["Comparison", "Apps", "Tools"],
    },
    {
      slug: "poker-liga-organisieren",
      title: "How to Organize a Poker League: The Complete Guide",
      excerpt:
        "Set up scoring, seasons and tiebreakers and add finished game night rounds to your league.",
      date: "March 22, 2026",
      readTime: "13 min",
      tags: ["League", "Organization", "Advanced"],
    },
    {
      slug: "icm-erklaert",
      title: "ICM Explained: Understanding the Independent Chip Model",
      excerpt:
        "How the Independent Chip Model estimates stack values for deals and why points games use different rules.",
      date: "March 22, 2026",
      readTime: "11 min",
      tags: ["Strategy", "ICM", "Advanced"],
    },
    {
      slug: "poker-chips-guide",
      title: "Poker Chips Guide: Colors, Values, and Distribution",
      excerpt:
        "Check your chip case, deal equal stacks and plan reserves. Three examples show how to divide chips for your home game.",
      date: "March 22, 2026",
      readTime: "10 min",
      tags: ["Equipment", "Chips", "Beginner"],
    },
    {
      slug: "multi-table-turnier",
      title: "Multi-Table Home Game Tournaments: How It Works",
      excerpt:
        "Seat up to 96 players, plan a final table or play a shootout where table winners meet in the final.",
      date: "March 22, 2026",
      readTime: "12 min",
      tags: ["Multi-Table", "Organization", "Advanced"],
    },
  ],
};

const t = {
  de: {
    heading: "Poker Ratgeber & Tipps",
    subtitle:
      "Guides, Tutorials und Vergleiche rund um Poker-Turniere, Blindstrukturen und Timer-Apps.",
    readTime: "Lesezeit",
    backToHome: "Zurück zur Startseite",
  },
  en: {
    heading: "Poker Guides & Tips",
    subtitle:
      "Guides, tutorials, and comparisons about poker tournaments, blind structures, and timer apps.",
    readTime: "read",
    backToHome: "Back to homepage",
  },
};

export default function BlogContent() {
  const { locale } = useLocale();
  const c = t[locale];
  const arts = articles[locale];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SubpageHeader
        locale={locale}
        backHref="/"
        backLabel={{ de: "← Startseite", en: "← Homepage" }}
      />

      <BreadcrumbJsonLd items={[{ name: "Blog", href: "/blog" }]} />
      <main className="mx-auto max-w-4xl px-4 pt-6 pb-16">
        <span className="text-xs font-bold tracking-[0.2em] text-emerald uppercase">Blog</span>
        <h1 className="mt-2 text-4xl sm:text-5xl font-black text-foreground">{c.heading}</h1>
        <p className="mt-4 text-lg text-muted max-w-2xl">{c.subtitle}</p>

        <div className="journal">
          <Link className="lead-guide" href={"/blog/" + arts[0].slug}>
            <Image src="/homegame.webp" alt="" width={1440} height={810} unoptimized />
            <div>
              <span>
                {arts[0].readTime} {c.readTime}
              </span>
              <h2>{arts[0].title}</h2>
              <p>{arts[0].excerpt}</p>
            </div>
          </Link>
          {arts.slice(1).map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="group block border-t border-border py-8"
            >
              <div className="flex flex-wrap gap-2 mb-3">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-emerald/10 border border-emerald/20 px-3 py-0.5 text-xs text-emerald"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-foreground group-hover:text-emerald transition-colors">
                {article.title}
              </h2>
              <p className="mt-2 text-muted leading-relaxed">{article.excerpt}</p>
              <div className="mt-4 flex items-center gap-4 text-sm text-muted">
                <span>{article.date}</span>
                <span>·</span>
                <span>
                  {article.readTime} {c.readTime}
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-border/50 text-center">
          <Link
            href="/"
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
            {c.backToHome}
          </Link>
        </div>
      </main>
    </div>
  );
}
