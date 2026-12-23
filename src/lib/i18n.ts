export type Locale = "de" | "en";

const de = {
  support: {
    navLabel: "Unterstützen",
    label: "Freiwilliger Beitrag",
    title: "Einen Kaffee für die Entwicklung?",
    subtitle:
      "Du nutzt den Timer regelmäßig? Wenn du möchtest, kannst du mir bei den Kosten für Hosting und Entwicklung helfen.",
    pageIntro:
      "Ich entwickle 7Mountain Poker in meiner Freizeit. Wenn dir die App den Pokerabend erleichtert, kannst du das Projekt hier unterstützen. Alle Funktionen bleiben kostenlos.",
    disclaimer: "Freiwillig und ohne Gegenleistung. Der Link öffnet die Seite des Anbieters.",
    thanks: "Danke für deine Unterstützung!",
    backHome: "Zurück zur Startseite",
    options: {
      buyMeACoffee: { name: "Buy Me a Coffee", desc: "Einen Kaffee ausgeben" },
      paypal: { name: "PayPal", desc: "Zum PayPal-Pool" },
    },
  },
  highlights: ["Blinds & Timer", "TV-Modus", "Fernbedienung", "Poker-Liga"],
  captions: [
    "Automatische Levelwechsel",
    "Uhr und Spielstände",
    "Direkt vom Smartphone",
    "Ranglisten und Statistiken",
  ],
  gallery: "Ein Blick in die App",
  slides: [
    [
      "TV & Fernbedienung",
      "Alle sehen die Uhr. Du bleibst am Tisch.",
      "Zeige Blinds, Pausen und die aktiven Spieler auf dem großen Bildschirm. Vom Handy aus hältst du die Uhr an oder gibst den Dealer-Button weiter.",
    ],
    [
      "Blindstruktur",
      "Wann wollt ihr fertig sein?",
      "Wähle ein Tempo oder gib die gewünschte Dauer vor. Der Generator plant Level und Pausen. Selbst im Spiel kannst du kommende Blinds und Antes ändern.",
    ],
    [
      "Turnieruhr",
      "Die Uhr im Fokus",
      "Blende die Seitenleisten mit F aus. Aktuelle und nächste Blinds bleiben sichtbar. Auf Wunsch sagt die App den Levelwechsel auf Deutsch oder Englisch an.",
    ],
    [
      "Liga & Statistik",
      "Wer liegt in der Liga vorn?",
      "Verfolge die Punkte über alle Spieltage. Vergleiche zwei Saisons im Spielerprofil oder sieh im direkten Duell nach, wer öfter vorne lag.",
    ],
    [
      "Zuschauerlink",
      "Mitfiebern von überall",
      "Teile die Uhr per Link oder QR-Code mit bis zu acht Geräten. Alle mit dem Link sehen Blinds, Ante, Pausen und Spielerzahl. Namen und Steuerung bleiben privat. Du kannst die Freigabe jederzeit beenden.",
    ],
  ],

  tools: "Am Spieltisch",
  latest: "Neu in Version 7.24",
  now: "Führe doppelte Spielerprofile zusammen, ohne alte Ergebnisse zu überschreiben. Über einen gemeinsamen Link können bis zu acht Gäste die Turnieruhr live verfolgen.",
  questions: [
    [
      "Wie organisiere ich mehrere Tische?",
      "Im Schnellstart sind bis zu 48 Spieler möglich, im Spielerbereich kannst du bis zu 96 freischalten. Verteile die Plätze, gleiche Tische aus und führe die letzten Spieler am Final Table zusammen. Mit Hand für Hand synchronisierst du die Tische kurz vor der Bubble.",
    ],
    [
      "Kann ich Fehler im laufenden Turnier korrigieren?",
      "Nimm einen Rebuy oder ein Ausscheiden zurück. Für falsche Buchungen gibt es die Stornofunktion. Das letzte Ausscheiden bestätigst du am Hauptgerät.",
    ],
    [
      "Wie einigen wir uns am Final Table?",
      "Bei zwei bis sechs aktiven Spielern kannst du eine gleichmäßige Aufteilung, einen Chip Chop oder einen ICM-Deal vergleichen. Für die letzten beiden trägst du zuerst alle Chipstände ein.",
    ],
    [
      "Welche Spielvarianten gibt es?",
      "Aktiviere Rebuy, Add-on, Re-Entry oder Bounty in der Einrichtung. Wähle zwischen festem Kopfgeld, Progressive KO und Mystery Bounty. Bei einem All-in mit unterschiedlichen Stacks hilft der Side-Pot-Rechner.",
    ],
    [
      "Kann ich ein Turnier fortsetzen?",
      "Öffne die App im selben Browserprofil und wähle „Fortsetzen“. Die Uhr wartet auf dein Startsignal. Du kannst auch eine Vorlage speichern oder sie per 7MPX-Link weitergeben.",
    ],
    [
      "Was funktioniert ohne Internet?",
      "Öffne die App vor dem Spiel einmal online. Timer und lokale TV-Anzeige laufen danach offline. Lade für Ansagen vorab das Sprachpaket unter „Datensicherung“. Für die Kopplung mit Handy oder einem anderen Gerät brauchst du Internet.",
    ],
    [
      "Wie sichere ich die Ergebnisse?",
      "Die Daten bleiben im verwendeten Browserprofil. Sichere sie vor einem Gerätewechsel als Datei. Blindplan, Ergebnis und Ligatabelle lassen sich drucken, die Tabelle auch als PDF exportieren.",
    ],
  ],
  knockout: "Progressive KO",
  knockoutInfo:
    "Bei jedem K. o. wird das Kopfgeld geteilt. Einen Teil bekommst du sofort, der Rest erhöht dein eigenes Kopfgeld. Wer das Turnier gewinnt, behält auch das eigene Kopfgeld.",
  start: "Wie lange wollt ihr spielen?",
  instructions:
    "Öffne die App und überspringe bei Bedarf den Assistenten. Wähle unter „Schnellstart“ neben der Vorlage „Direkt starten“, stelle die Spielerzahl ein und tippe auf „Los!“.",
  speed: "Dauer ca.",
  level: "Min. pro Level",
  stack: "Startchips",
  read: "Zum Guide",
  tips: "Tipps für dein Homegame",
  guides: ["Das erste Turnier planen", "Chips richtig verteilen", "Eine Poker-Liga gründen"],
  privacy: "Datenschutz",
  legal: "Impressum",
};

const en: typeof de = {
  support: {
    navLabel: "Support",
    label: "Optional support",
    title: "Buy the developer a coffee?",
    subtitle: "Enjoy using the timer? You can help cover hosting and development costs.",
    pageIntro:
      "I build 7Mountain Poker in my spare time. If the app makes poker night easier, you can support the project here. All features remain free.",
    disclaimer: "Support is voluntary and comes with no perks. Links open the provider’s website.",
    thanks: "Thanks for supporting the project!",
    backHome: "Back to home",
    options: {
      buyMeACoffee: { name: "Buy Me a Coffee", desc: "Treat me to a coffee" },
      paypal: { name: "PayPal", desc: "Visit the PayPal pool" },
    },
  },
  highlights: ["Blinds & timer", "TV mode", "Remote control", "Poker league"],
  captions: [
    "Automatic level changes",
    "Clock and standings",
    "From your phone",
    "Rankings and stats",
  ],
  gallery: "Inside the app",
  slides: [
    [
      "TV & remote",
      "The clock on TV. You at the table.",
      "Show blinds, breaks and remaining players on the big screen. Pause the timer or move the dealer button from your phone.",
    ],
    [
      "Blind schedule",
      "When do you want to finish?",
      "Pick a pace or set your target duration. The generator plans levels and breaks. Adjust upcoming blinds and antes even after play starts.",
    ],
    [
      "Tournament timer",
      "Focus on the clock",
      "Press F to hide the sidebars. Current and upcoming blinds stay visible. Turn on voice announcements for level changes in English or German.",
    ],
    [
      "Leagues & stats",
      "Who’s catching up?",
      "Follow the points race across game days. Compare two seasons in a player profile or see who came out ahead more often in a head-to-head matchup.",
    ],
    [
      "Spectator link",
      "Watch from anywhere",
      "Share the clock via link or QR code with up to eight devices. Anyone with the link sees blinds, antes, breaks and player counts. Names and controls stay private. End access at any time.",
    ],
  ],

  tools: "At the table",
  latest: "New in version 7.24",
  now: "Merge duplicate player profiles without overwriting original results. Up to eight guests can follow the live clock with one shared link.",
  questions: [
    [
      "How do I run multiple tables?",
      "Quick start supports up to 48 players. Enable up to 96 in the player settings. Assign seats, balance tables and bring the remaining players to the final table. Hand-for-hand mode keeps tables in sync near the bubble.",
    ],
    [
      "Can I correct mistakes during play?",
      "Undo rebuys or eliminations. Reverse incorrect payments in the ledger. The host confirms the last elimination.",
    ],
    [
      "How do we agree on a final table deal?",
      "With two to six players left, compare an even split, a chip chop or an ICM deal. Enter all remaining stacks for the latter two.",
    ],
    [
      "Which formats can we play?",
      "Enable rebuys, add-ons, re-entry or bounties during setup. Choose fixed bounty, Progressive KO or Mystery Bounty. The side pot calculator handles all-ins with different stack sizes.",
    ],
    [
      "Can I resume a tournament?",
      "Open the app in the same browser profile and choose Resume. The clock waits for you to start it. You can also save a template or share it via a 7MPX link.",
    ],
    [
      "What works offline?",
      "Open the app online before game night. The clock and local TV window then work offline. Download the voice pack in advance for offline announcements. Pairing your phone or another device needs internet access.",
    ],
    [
      "How can I save my results?",
      "Data stays in your browser profile. Export a backup before switching devices. Print blind schedules, results and standings or export standings as a PDF.",
    ],
  ],
  knockout: "Progressive KO",
  knockoutInfo:
    "Each knockout splits the eliminated player’s bounty. You receive one part immediately and the rest increases your own bounty.",
  start: "How long do you want to play?",
  instructions:
    "Open the app and skip the wizard if needed. Choose Quick Start next to your preset, set the player count and tap Go!",
  speed: "About",
  level: "min per level",
  stack: "starting chips",
  read: "Read the guide",
  tips: "Home game guides",
  guides: ["Plan your first tournament", "Distribute your chips", "Start a poker league"],
  privacy: "Privacy",
  legal: "Legal notice",
};

export type Translations = typeof de;
export const getTranslations = (locale: Locale) => (locale === "de" ? de : en);
