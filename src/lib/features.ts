import type { Shot } from "@/components/ImageLightbox";
import type { Locale } from "./i18n";

export const highlights = ["blindstruktur", "tv-modus", "fernbedienung", "liga"] as const;
export type Feature = (typeof highlights)[number] | "icm-rechner";

type Details = {
  title: string;
  intro: string;
  sections: [string, string][];
  guide: string;
  guideTitle: string;
};

export const shots: Record<Shot, Record<Locale, string>> = {
  tv: {
    de: "TV-Fenster mit Turnieruhr und acht Spielern",
    en: "TV window with the clock and eight players",
  },
  remote: {
    de: "Gekoppelte Handy-Fernbedienung mit Timer und Spielerkontrollen",
    en: "Paired phone with timer and player controls",
  },
  blinds: {
    de: "Blindgenerator mit Vorschau der Level und Pausen",
    en: "Blind generator with levels and scheduled breaks",
  },
  charts: {
    de: "Punkteverlauf von acht Spielern in einer Beispielliga",
    en: "Points over seven game days in a sample league",
  },
  watch: {
    de: "Uhr, Blinds und Spielerzahl für Zuschauer",
    en: "Clock, blinds and player count for spectators",
  },
  profile: { de: "Saisonvergleich im Profil von River", en: "River's season comparison" },
  setup: { de: "Die drei Schnellstartvorlagen in der App", en: "The three quick start presets" },
  timer: { de: "Turnieruhr ohne Seitenleisten", en: "Tournament clock with the sidebars hidden" },
};

export const features: Record<Feature, { shot?: Shot } & Record<Locale, Details>> = {
  "tv-modus": {
    shot: "tv",
    de: {
      title: "Poker-Timer im TV-Modus",
      intro:
        "Ein Blick auf den Fernseher genügt für die Restzeit und die nächsten Blinds. Stell selbst ein, welche Informationen deine Runde sieht.",
      sections: [
        [
          "Zweites Fenster öffnen",
          "Drücke im Spiel T oder wähle unter „Teilen / Anzeigen“ das zweite Fenster. Ziehe es auf den angeschlossenen Fernseher oder Beamer. Erlaube bei Bedarf Pop-ups. Diese Variante funktioniert nach der Erstinstallation auch offline.",
        ],
        [
          "Vier Layouts zur Auswahl",
          "Standard teilt den Platz im Verhältnis 55 zu 45. Kompakt lässt mehr Raum für die Tabelle. Für große Abstände gibt es die extragroße Uhr oder den reinen Timer.",
        ],
        [
          "Ansichten auswählen",
          "Je nach Daten wechseln bis zu zehn Ansichten, darunter Spieler, Blinds, Chips, Sitzplan und Liga. Schalte Saisonhighlights optional dazu. Mit P pausierst du den Wechsel und mit den Pfeiltasten blätterst du selbst.",
        ],
        [
          "Ein eigenes Gerät verbinden",
          "Für einen Smart-TV oder ein Tablet mit eigenem Browser wählst du „Geräte online verbinden“. Öffne die Anzeigeeinladung und prüfe den Kurzcode am Hauptgerät. Private Buchungen bleiben dort.",
        ],
      ],
      guide: "/features/fernbedienung",
      guideTitle: "Vom Handy steuern",
    },
    en: {
      title: "Poker timer on TV",
      intro:
        "See time left and upcoming blinds at a glance. Choose what your players see on the big screen.",
      sections: [
        [
          "Open a second window",
          "Press T during play or open the second window under Share / Display. Move it to your connected TV or projector. Allow pop-ups if needed. This works offline after initial installation.",
        ],
        [
          "Four layouts",
          "Standard uses a 55/45 split. Compact leaves more room for stats. Pick the extra large clock or timer only for longer viewing distances.",
        ],
        [
          "Pick the screens",
          "Rotate up to ten views depending on available data, including players, blinds, chips, seating and league standings. Enable season highlights if you like. Press P to pause rotation and use the arrows to switch manually.",
        ],
        [
          "Connect a separate device",
          "For a smart TV or tablet with its own browser, connect devices online, open the display invitation and verify the short code on the host. Private transactions stay off the TV.",
        ],
      ],
      guide: "/features/fernbedienung",
      guideTitle: "Control from your phone",
    },
  },
  fernbedienung: {
    shot: "remote",
    de: {
      title: "Dein Handy als Fernbedienung",
      intro:
        "Halte die Uhr direkt am Tisch an, wechsle das Level oder starte eine Entscheidungsfrist mit Call the Clock.",
      sections: [
        [
          "Verbinden",
          "Öffne im Spiel „Teilen / Anzeigen“ und dann „Geräte online verbinden“. Scanne den QR-Code mit dem Smartphone oder öffne den Einladungslink. Dafür brauchst du Internet.",
        ],
        [
          "Rolle und Kurzcode prüfen",
          "Vergleiche den Code auf beiden Geräten und bestätige am Hauptgerät. Jedes einzeln gekoppelte Gerät erhält seine eigene Einladung. Mit „Steuerung“ verwaltest du Timer und Spieler, mit „Kasse“ die offenen Beträge.",
        ],
        [
          "Spieler verwalten",
          "Klappe die Spielerliste auf, um ein Ausscheiden, einen Rebuy oder ein Add-on zu erfassen. Das letzte Ausscheiden bestätigst du am Hauptgerät.",
        ],
        [
          "Zuschauer einladen",
          "Wähle „Zuschauerlink freigeben“. Bis zu acht Geräte können über den Link oder QR-Code gleichzeitig zusehen. Wer den Link hat, kann ohne Einzelbestätigung beitreten. Namen, Buchungen und Steuerung bleiben privat. Schalte den Link ab, um alle Zuschauer zu trennen.",
        ],
        [
          "Zugriff beenden",
          "Trenne einzelne Geräte oder beende die Online-Kopplung. Nach einem Neustart des Hauptgeräts brauchst du neue Einladungen.",
        ],
      ],
      guide: "/features/tv-modus",
      guideTitle: "TV-Fenster einrichten",
    },
    en: {
      title: "Use your phone as a remote",
      intro:
        "Pause the clock from your seat, change levels or start a decision countdown with Call the Clock.",
      sections: [
        [
          "Connect",
          "During play open Share / Display and start online pairing. Scan the QR code on your phone or open the invitation link. Pairing requires internet access.",
        ],
        [
          "Check the role and short code",
          "Compare codes on both devices and approve on the host. Each individually paired device needs its own invitation. Controllers manage the timer and players. The cashier role handles outstanding amounts.",
        ],
        [
          "Manage players",
          "Expand the roster to record an elimination, rebuy or add-on. Confirm the final elimination on the host.",
        ],
        [
          "Invite spectators",
          "Choose Enable spectator link. Up to eight devices can watch simultaneously. Anyone with the link or QR code can join without individual approval. Names, transactions and controls stay private. Disable the link to disconnect all viewers.",
        ],
        [
          "End access",
          "Disconnect a single device or end online pairing. Restarting the host invalidates old invitations.",
        ],
      ],
      guide: "/features/tv-modus",
      guideTitle: "Set up the TV window",
    },
  },
  liga: {
    shot: "charts",
    de: {
      title: "Eure Poker-Liga",
      intro:
        "Jeder Spieltag zählt. Verfolge die Punkte über die Saison, prüfe die Finalqualifikation und vergleiche eure persönlichen Rekorde.",
      sections: [
        [
          "Liga anlegen",
          "Öffne „Ligen“, wähle „Neue Liga“ und vergib einen Namen. Lege euer Punktesystem, die Saison und mögliche Streichergebnisse fest.",
        ],
        [
          "Spieltag starten",
          "Starte den nächsten Spieltag aus der Liga und prüfe die Spielerliste. Die Live-Tabelle zeigt noch während des Turniers, wie sich die Platzierungen verschieben.",
        ],
        [
          "Zwei Saisons vergleichen",
          "Öffne bei mindestens zwei Saisons einen Namen in der Tabelle. Im Saisonvergleich siehst du Rang, Punkte, Teilnahmen, Siege, Siegquote und Bestleistungen nebeneinander.",
        ],
        [
          "Spielerprofile bereinigen",
          "In der Statistik kannst du doppelte Profile zusammenführen und Namen korrigieren. Die Vorschau zeigt Konflikte. Einzelne Verknüpfungen lassen sich später lösen, die Originalergebnisse bleiben erhalten.",
        ],
        [
          "Tabelle weitergeben",
          "Drucke die gewählte Tabelle, exportiere sie als CSV oder PDF oder teile die Wertung per QR-Code. Persönliche Notizen bleiben aus der geteilten Ligadatei heraus.",
        ],
      ],
      guide: "/blog/poker-liga-organisieren",
      guideTitle: "Ligaplanung im Detail",
    },
    en: {
      title: "Your poker league",
      intro:
        "Every game counts. Track points over the season, follow qualification and compare personal records.",
      sections: [
        [
          "Create a league",
          "Open Leagues, select New League and choose a name. Define points, seasons and dropped results.",
        ],
        [
          "Start a game day",
          "Start the next game day from your league and check the roster. Live standings reflect changes as players are eliminated.",
        ],
        [
          "Compare seasons",
          "Once you have two seasons, select a player in the standings. Compare ranks, points, appearances, wins, win rates and personal records side by side.",
        ],
        [
          "Tidy up player profiles",
          "Rename players and merge duplicate profiles in Statistics. Preview conflicts first. You can unlink individual results later without changing the original records.",
        ],
        [
          "Share standings",
          "Print the chosen table, export a CSV or PDF or share standings via QR code. Personal notes stay out of shared league files.",
        ],
      ],
      guide: "/blog/poker-liga-organisieren",
      guideTitle: "League guide",
    },
  },
  blindstruktur: {
    shot: "blinds",
    de: {
      title: "Blindstruktur planen",
      intro:
        "Wähle das Tempo für euren Abend. Die Vorschau zeigt dir vor dem Start, wie sich Blinds, Level und Pausen verteilen.",
      sections: [
        [
          "Tempo oder Dauer wählen",
          "Öffne unter „Struktur“ den Blindgenerator. Wähle Schnell, Normal oder Langsam. Unter „Nach Endzeit“ kannst du die gewünschte Dauer eingeben. Wann das Turnier endet, hängt vom Spielverlauf ab.",
        ],
        [
          "Chips und Ante abstimmen",
          "Der Generator berücksichtigt die Startchips und rundet bei aktiver Chipverwaltung auf spielbare Werte. Wähle ein Standard-Ante oder ein Big-Blind-Ante.",
        ],
        [
          "Im Turnier nachjustieren",
          "Öffne im Zahnrad-Menü „Kommende Blinds ändern“. Passe ein späteres Level an und übernimm die Blinds. Die Uhr läuft weiter und bisherige Aktionen bleiben erhalten.",
        ],
        [
          "Plan mitnehmen",
          "Speichere die Einstellungen als Vorlage. Im letzten Einrichtungsschritt kannst du die Struktur ausdrucken oder als CSV exportieren.",
        ],
      ],
      guide: "/blog/perfekte-blindstruktur",
      guideTitle: "Beispiele für Homegames",
    },
    en: {
      title: "Build a blind schedule",
      intro:
        "Pick a pace for the evening. Preview the blinds, levels and breaks before the first hand.",
      sections: [
        [
          "Choose speed or duration",
          "Open the generator under Structure. Pick fast, normal or slow, or enter your target duration. The actual finish time depends on play.",
        ],
        [
          "Match chips and antes",
          "The generator accounts for starting stacks and rounds to available denominations when chips are enabled. Choose a standard or big blind ante.",
        ],
        [
          "Adjust future levels",
          "Use the settings menu to change upcoming blinds and antes. The clock keeps running and previous actions remain intact.",
        ],
        [
          "Save the schedule",
          "Save a template for next time. Print the schedule or export a CSV in the final setup step.",
        ],
      ],
      guide: "/blog/perfekte-blindstruktur",
      guideTitle: "Home game examples",
    },
  },
  "icm-rechner": {
    de: {
      title: "ICM-Rechner für den Final Table",
      intro:
        "Wie verändert ein großer Stack die Chancen auf die nächsten Plätze? Das Independent Chip Model schätzt aus Chipständen und Auszahlungsstruktur den Anteil jedes Spielers.",
      sections: [
        [
          "Chipstände prüfen",
          "Öffne in den Spieleinstellungen den ICM-Rechner. Für einen ICM-Deal müssen alle verbliebenen Spieler einen positiven Chipstand haben.",
        ],
        [
          "Die Berechnung verstehen",
          "Das Modell gewichtet die möglichen Platzierungen anhand der relativen Chipanteile. Bis zehn Spieler rechnet die App exakt, bei größeren Feldern nutzt sie eine Monte-Carlo-Simulation.",
        ],
        [
          "Varianten vergleichen",
          "Im Deal-Menü kannst du bei zwei bis sechs Aktiven zwischen ICM, Chip Chop und gleichmäßiger Aufteilung wählen. Beim Chip Chop entscheidet nur der Anteil an den Chips.",
        ],
        [
          "Deal abschließen",
          "Verteile die verbliebenen Anteile und prüfe die Summe. Platzierungen bereits ausgeschiedener Spieler bleiben berücksichtigt. Ein bestätigter Deal beendet das Turnier.",
        ],
      ],
      guide: "/blog/icm-erklaert",
      guideTitle: "ICM an Beispielen verstehen",
    },
    en: {
      title: "ICM calculator for the final table",
      intro:
        "How does a big stack affect finishing positions? The Independent Chip Model estimates each player’s share using chip counts and the payout structure.",
      sections: [
        [
          "Check the stacks",
          "Open the ICM calculator in game settings. An ICM deal requires a positive chip count for each remaining player.",
        ],
        [
          "Understand the calculation",
          "The model weighs possible finishing orders using relative stacks. The app calculates exact values for up to ten players and runs a Monte Carlo simulation for larger fields.",
        ],
        [
          "Compare options",
          "With two to six active players, compare ICM, chip chop and even split in the deal menu. A chip chop uses only each player’s proportion of chips.",
        ],
        [
          "Finish a deal",
          "Adjust shares and verify the total. Eliminated players keep their allocated shares. Confirming a deal ends the tournament.",
        ],
      ],
      guide: "/blog/icm-erklaert",
      guideTitle: "Explore ICM examples",
    },
  },
};
