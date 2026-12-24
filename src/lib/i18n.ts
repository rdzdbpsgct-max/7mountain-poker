import { appVersion } from "./appRelease";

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
      "Verfolge die Punkte über alle Spieltage. Vergleiche zwei Saisons im Spielerprofil. Unter „Statistiken“ kannst du doppelte Profile zusammenführen. Die Originalergebnisse bleiben erhalten.",
    ],
    [
      "Zuschauerlink",
      "Mitfiebern von überall",
      "Teile die Uhr per Link oder QR-Code mit bis zu acht Geräten. Alle mit dem Link sehen Blinds, Ante, Pausen und Spielerzahl. Namen und Steuerung bleiben privat. Du kannst die Freigabe jederzeit beenden.",
    ],
    [
      "Spielabend",
      "Wer holt den Pokal?",
      "Spielt ohne Geld um Plätze oder Punkte. Ein Heads-up-Baum zeigt die nächsten Duelle. Beim Shootout treffen die Tischsieger im Finale aufeinander. Auf dem TV verfolgt ihr die gemeinsame Wertung.",
    ],
  ],
  gameNight: "Spielabend Schritt für Schritt",
  tools: "Am Spieltisch",
  latest: `Neu in Version ${appVersion}`,
  now: "Im Zeitturnier kannst du nach Ablauf noch die letzte Hand nachtragen. Deine Chipstände und die Reihenfolge bei Gleichstand bleiben beim Neuladen erhalten. Die vorläufige Wertung zeigt schon die sicheren Platzpunkte.",
  questions: [
    [
      "Wie organisiere ich mehrere Tische?",
      "Der Schnellstart unterstützt bis zu 48 Personen. Unter „Spieler“ kannst du 20, 48 oder 96 Plätze wählen. Ohne eigenen Sitzplan legt die App ab 21 Personen automatisch Achtertische an. Den Tischausgleich kannst du automatisch ausführen lassen oder vorher prüfen.",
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
      "Du kannst Rebuys und Add-ons erlauben. Für einen Wiedereinstieg aktiviere Re-Entry und öffne die Nachmeldung. Als Kopfgeld stehen ein fester Betrag, Progressive KO und Mystery Bounty zur Wahl. Bei All-ins mit unterschiedlichen Stacks hilft der Side-Pot-Rechner.",
    ],
    [
      "Kann ich ein Turnier fortsetzen?",
      "Öffne dieselbe App-Adresse im selben Browserprofil und wähle „Fortsetzen“. Die Uhr wartet auf dein Startsignal. Beim Gerätewechsel brauchst du eine Datensicherung mit dem laufenden Spielstand.",
    ],
    [
      "Was funktioniert ohne Internet?",
      "Lade die App online vollständig. Öffne „Datensicherung“, lade bei Bedarf das Sprachpaket und wähle „Lokalen Betrieb prüfen“. Timer und zweites TV-Fenster laufen nach der Einrichtung offline. Für Handy-Kopplung, Spielerportal und Zuschauerlink brauchst du Internet.",
    ],
    [
      "Wie stelle ich Ansagen und Countdown ein?",
      "Öffne im Spiel über das Zahnrad „Audio & Ansagen“. Dort regelst du Sprache, Effekte, Countdown und Hinweise getrennt. Eigene Töne ordnest du im letzten Einrichtungsschritt unter „Eigene Audio-Dateien“ zu.",
    ],
    [
      "Wo finde ich die Anleitung?",
      "Öffne „Hilfe & Anleitung“ über das Fragezeichen oder unter „Weitere Funktionen“ (⋯). Anleitung und FAQ haben jeweils eine eigene Suche. Über dasselbe Menü in der Einrichtung kannst du die App installieren.",
    ],
    [
      "Wie sichere ich die Ergebnisse?",
      "Die Daten bleiben im verwendeten Browserprofil. Sichere sie vor einem Gerätewechsel als Datei. Blindplan, Ergebnis und Ligatabelle lassen sich drucken, die Tabelle auch als PDF exportieren.",
    ],
    [
      "Wie setze ich einen Spielabend fort?",
      "Öffne dieselbe App-Adresse im selben Browserprofil und wähle „Spielabend öffnen“. Für einen neuen Termin nutze nach der letzten Runde „Neuen Abend planen“ unter „Planen“. Die bisherigen Ergebnisse bleiben im Rundenarchiv.",
    ],
    [
      "Wie spielen wir ohne Geld?",
      "Wähle „Spielabend“ und trage eure Namen unter „Planen“ ein. Unter „Runde“ spielen 2 bis 96 Personen um Plätze oder Punkte, auf Wunsch in Teams. Im separaten klassischen Turnier kannst du Startgeld, Rebuy und Add-on jeweils auf 0 setzen. Lass für eine Runde ohne Geld auch Kopfgeld, Zuschüsse und garantierte Preise ausgeschaltet.",
    ],
    [
      "Was sehen die Gäste auf ihrem Handy?",
      "Im Spielerportal vergleichst du für jedes Gerät den Code und wählst eine Rolle. Alle freigegebenen Geräte sehen Uhr, Blinds und Spielerzahl. Für den eigenen Platz und persönliche Punkte ist eine Zuordnung nötig. Titel und Termin sowie die Tageswertung mit Namen gibst du separat frei.",
    ],
    [
      "Wie beenden wir eine Runde pünktlich?",
      "Wähle unter „Runde vorbereiten“ das „Zeitturnier“ und setze das „Zeitlimit in Minuten“. Die Einladungsdauer und die Zielzeit des Blindplans ändern das Limit nicht. Spielt die letzte Hand zu Ende, tragt bei Bedarf ein Ausscheiden nach und bestätigt dann die Chipstände und die Reihenfolge bei Gleichstand.",
    ],
  ],
  knockout: "Progressive KO",
  knockoutInfo:
    "Für einen Knockout erhältst du sofort die Hälfte des aktuellen Kopfgelds. Bei ungeraden Beträgen wird dein Anteil auf den nächsten Cent aufgerundet. Der Rest erhöht dein Kopfgeld. Bei einem Sieg oder einem Deal behältst du dein eigenes Kopfgeld.",
  start: "Wie lange wollt ihr spielen?",
  instructions:
    "Ohne Geld? Wähle „Spielabend“ oder „Sofort-Timer“. Für ein klassisches Turnier tippe im Schnellstart neben der Vorlage auf „Direkt starten“, wähle die Spielerzahl und dann „Los!“. So spielst du mit Platzhaltern ohne Ligawertung. Für eure Namen und Liga tippe auf den Vorlagennamen.",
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
      "Follow the points race across game days. Compare two seasons in a player profile. In Statistics you can merge duplicate profiles while preserving the original results.",
    ],
    [
      "Spectator link",
      "Watch from anywhere",
      "Share the clock via link or QR code with up to eight devices. Anyone with the link sees blinds, antes, breaks and player counts. Names and controls stay private. End access at any time.",
    ],
    [
      "Game night",
      "Who takes the trophy?",
      "Play for places or points without money. A heads-up bracket shows the next matches. In a shootout, table winners meet in the final. Follow the scores together on TV.",
    ],
  ],
  gameNight: "Game night step by step",
  tools: "At the table",
  latest: `New in version ${appVersion}`,
  now: "In a timed tournament you can record the final hand after time runs out. Reloading keeps your chip counts and tie-break order. The live standings include the placement points you’ve already secured.",
  questions: [
    [
      "How do I run multiple tables?",
      "Quick Start supports up to 48 people. Under Players, choose 20, 48 or 96 seats. With 21 or more players and no seating plan, the app creates eight-seat tables. Choose automatic balancing or review moves first.",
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
      "You can allow rebuys and add-ons. For re-entry, enable it in the rebuy settings and open late registration. Choose a fixed bounty, Progressive KO or Mystery Bounty. Use the side pot calculator for all-ins with different stack sizes.",
    ],
    [
      "Can I resume a tournament?",
      "Open the same app URL in the same browser profile and select Resume. The clock waits for you to start it. To switch devices, export a backup that includes your current game.",
    ],
    [
      "What works offline?",
      "Let the app finish loading online. Open Data backup, download the voice pack if needed and select Check local services. After setup the clock and local TV window work offline. Phone pairing, the player portal and the spectator link need internet access.",
    ],
    [
      "How do I set up audio and countdowns?",
      "During play, open Audio & Announcements using the gear icon. Adjust voice announcements, effects, countdown and alerts separately. Assign your own sounds in the last setup step under Custom Audio Files.",
    ],
    [
      "Where can I find the guide?",
      "Open Help & Guide using the question mark or the More menu (⋯). The guide and FAQ each have their own search field. You can also install the app from the More menu during setup.",
    ],
    [
      "How can I save my results?",
      "Data stays in your browser profile. Export a backup before switching devices. Print blind schedules, results and standings or export standings as a PDF.",
    ],
    [
      "How do I resume a game night?",
      "Open the same app URL in the same browser profile and select Open game night. For another date, go to Plan after your last round and choose Plan a new night. Past results stay in the round archive.",
    ],
    [
      "How do we play without money?",
      "Choose Game night and enter your names in Plan. Under Round, 2 to 96 players can play for places or points, individually or in teams. In a separate regular tournament, you can set the buy-in, rebuy and add-on costs to 0. For a game without money, leave bounties, added money and prize guarantees off too.",
    ],
    [
      "What can guests see on their phones?",
      "In the player portal, compare the code for each device and assign a role. All approved devices show the clock, blinds and player count. Personal seats and points require a player assignment. Sharing the title and date or the daily standings with names is optional.",
    ],
    [
      "How do we finish a round on time?",
      "In Set up round, choose Timed tournament and set Time limit in minutes. The invitation duration and the target finish for the blinds leave that limit unchanged. Finish the last hand, record any final eliminations, then confirm the chip counts and tie-break order.",
    ],
  ],
  knockout: "Progressive KO",
  knockoutInfo:
    "When you knock someone out, you receive half their current bounty immediately, including any odd cent. The rest increases your own bounty. You keep your own bounty if you win or agree to a deal.",
  start: "How long do you want to play?",
  instructions:
    "Playing without money? Choose Game night or Instant clock. For a regular tournament, tap Quick Start next to a preset, choose the player count and tap Go! This starts a game with placeholder names outside your league. Tap the preset name to keep your roster and league.",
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
