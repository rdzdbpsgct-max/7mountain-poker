import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { appVersion } from "@/lib/appRelease";
import Footer from "@/components/Footer";
import "./globals.css";

const fontDisplay = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const fontBody = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  display: "swap",
});

const fontMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://7mountain-poker.vercel.app";

export const viewport: Viewport = {
  themeColor: "#080e18",
};

export const metadata: Metadata = {
  title: "Kostenloser Poker Turnier Timer | 7Mountain Poker",
  description:
    "Plane dein Homegame mit dem kostenlosen Poker-Timer. Spielabend ohne Geld, TV-Uhr, Handy-Steuerung und Liga. Ohne Anmeldung.",
  keywords: [
    "Pokerabend ohne Geld",
    "Heads-up-Turnierbaum",
    "Poker Chipkoffer",
    "poker",
    "tournament",
    "timer",
    "blind structure",
    "poker timer",
    "turnier",
    "pokertimer",
    "blindstruktur",
    "tv modus",
    "fernbedienung",
    "liga",
    "poker turnier timer",
    "poker timer app",
    "poker turnier planen",
    "icm rechner",
    "deal making",
    "call the clock",
    "statistik dashboard",
  ],
  metadataBase: new URL(siteUrl),
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Kostenloser Poker Turnier Timer | 7Mountain Poker",
    description:
      "Poker-Timer mit Spielabend ohne Geld, TV-Modus, Fernbedienung, Ligen und Chipkoffer. Kostenlos und ohne Anmeldung.",
    type: "website",
    url: siteUrl,
    siteName: "7Mountain Poker",
    locale: "de_DE",
    alternateLocale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kostenloser Poker Turnier Timer | 7Mountain Poker",
    description:
      "Poker-Timer mit Spielabend ohne Geld, TV-Modus, Ligen und Chipkoffer. Kostenlos und ohne Anmeldung.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "7Mountain Poker",
      alternateName: "7Mountain Poker Tournament Timer",
      description:
        "Free poker tournament timer for home games. Play for points, plan blinds, manage chip cases and leagues and show the clock on TV. No signup required.",
      url: "https://7mountainpoker.vercel.app/",
      softwareVersion: appVersion,
      applicationCategory: "GameApplication",
      operatingSystem: "Any",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      featureList: [
        "Game nights without money, with invitations, attendance and team scores",
        "Heads-up brackets, shootouts, timed tournaments and qualifiers",
        "Knockout points, mystery points and non-cash prizes",
        "Chip case inventory, starting stacks and reserves",
        "Instant clock, target finish time and a scheduled break",
        "Optional player portal with individual approvals for up to 16 devices",
        "Tournament Timer",
        "Shared spectator link for up to eight devices",
        "Progressive KO and player profiles",
        "Blind structure generator with three speeds or a target duration",
        "Player management for up to 96 seats, waiting list and table balancing",
        "TV Mode with four layouts and up to ten views",
        "Multi-Controller Smartphone Remote",
        "Voice Announcements (DE + EN) + Custom Audio",
        "Leagues with charts and season comparison",
        "ICM Calculator & Deal-Making (Chop)",
        "Statistics Dashboard with Trend Charts",
        "Side Pot Calculator",
        "Rebuy, Add-On, Bounty & Re-Entry",
        "Call the Clock (Shot Clock)",
        "League exports (CSV, PDF)",
        "Offline clock and local TV display after setup",
        "Setup wizard, guided tour and searchable help in German and English",
      ],
      author: {
        "@type": "Organization",
        name: "7Mountain Poker",
        url: siteUrl,
      },
      inLanguage: ["de", "en"],
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "7Mountain Poker",
      url: siteUrl,
      logo: `${siteUrl}/icon-512.png`,
      founder: {
        "@type": "Person",
        name: "Michael Prill",
      },
    },
  ];

  // JSON-LD is a static, hardcoded object with no user input - safe to serialize
  const jsonLdString = JSON.stringify(jsonLd);

  return (
    <html lang="de" className={`${fontDisplay.variable} ${fontBody.variable} ${fontMono.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
