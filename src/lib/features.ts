import type { Shot } from "@/components/ImageLightbox";
import type { Locale } from "./i18n";

export const highlights = ["blindstruktur", "tv-modus", "fernbedienung", "liga"] as const;
export type Feature = (typeof highlights)[number] | "icm-rechner" | "spielabend";

type Details = {
  title: string;
  intro: string;
  sections: [string, string, Shot?][];
  guide: string;
  guideTitle: string;
};

export const shots: Record<Shot, Record<Locale, string>> = {
  night: {
    de: "Spielabend mit Uhr und Wertung auf dem gemeinsamen Bildschirm",
    en: "Game night clock and scores on the shared display",
  },
  bracket: {
    de: "Heads-up-Baum mit den Paarungen der ersten Runde",
    en: "Heads-up bracket showing the opening matches",
  },
  kit: {
    de: "Chipkoffer mit Stückzahlen und Startstacks",
    en: "Chip case inventory and starting stacks",
  },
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
  setup: { de: "Spielabend, Sofort-Timer und die drei Schnellstartvorlagen", en: "Game night, instant clock and three quick start presets" },
  timer: { de: "Turnieruhr ohne Seitenleisten", en: "Tournament clock with the sidebars hidden" },
};

export const features: Record<Feature, { shot?: Shot } & Record<Locale, Details>> = {
  spielabend: {
    shot: "night",
    de: {
      title: "Ein Pokerabend ohne Geld",
      intro:
        "Wer spielt mit, wer sitzt wo und wer gewinnt den Abend? Im „Spielabend“ spielst du mit 2 bis 96 Personen um Plätze oder Punkte. Ein klassisches Turnier bleibt separat gespeichert.",
      sections: [
        [
          "1. Erst ausprobieren",
          "Wähle „Spielabend“ im Assistenten oder unter „Basis“. „Demo ansehen“ im Reiter „Runde“ zeigt eine Beispielrunde und verändert eure Wertung nicht. Für eine reine Blind-Uhr führt der „Sofort-Timer“ direkt zur Uhr.",
        ],
        [
          "2. Plätze vergeben",
          "Trage unter „Planen“ Termin, Dauer, Ort und Plätze ein. Teile die Einladung oder lade die Kalenderdatei. Bei monatlichen Terminen am 31. gilt in kürzeren Monaten der letzte Tag. Trenne Namen mit Komma oder Zeilenumbruch und wähle „Als Zusagen eintragen“. Prüfe die Warteliste und markiere Anwesende beim Eintreffen. Für die Teamwertung vergibst du gleiche Teamnamen.",
        ],
        [
          "3. Koffer und Uhr prüfen",
          "Unter „Mehr Funktionen“ findest du den „Chipkoffer“. Erfasse Stückelungen und Bestände, prüfe den Startstack und die Reserve. Unter „Uhr“ kannst du die Blinds auf eine Dauer oder Zielzeit abstimmen und eine Essenspause einplanen.",
          "kit",
        ],
        [
          "4. Das Format wählen",
          "Öffne „Runde vorbereiten“. Wähle „Nur Platzierung“ für eine Runde ohne Punkte oder öffne „Punkte, Sachpreise und Bonus“, um eure Wertung festzulegen. Bei Punkte-KO zählt jedes Ausscheiden für die gewinnende Person. Bei Mystery-Punkten wird beim K. o. ein Los aufgedeckt. Bei einer Korrektur bleibt der Loswert erhalten.",
        ],
        [
          "5. Paarungen und Sonderregeln",
          "Im Heads-up-Baum markierst du pro Duell den Sieger. Freilose füllen den Baum auf. Beim Shootout zieht pro Tisch eine Person ins Finale ein. Die Qualifikation vergibt Plätze für eine Folgerunde. Im „Zeitturnier“ legst du das „Zeitlimit in Minuten“ unabhängig von der Einladung und dem Blindplan fest. Optional könnt ihr Sachpreise oder einen Last-Longer-Vergleich vereinbaren.",
          "bracket",
        ],
        [
          "6. Am Tisch spielen",
          "Prüfe die Plätze und wähle „Runde starten“. Die Uhr beginnt in Level 1, bei geplantem Start zur eingestellten Zeit. Erfasse unter „Runde“ jedes Ausscheiden. Läuft das Zeitlimit während einer Hand ab, spielt sie zu Ende. Bei Bedarf wähle „Letzte Hand nachtragen“, erfasse das Ausscheiden und tippe auf „Zur Chipzählung“. Trage die übrigen Chipstände ein. Bei Gleichstand ordne die Namen mit den Pfeilen und markiere „Stichentscheid bestätigt“. Beim Neuladen bleiben Zahlen und Reihenfolge erhalten. Bestätige den Stichentscheid erneut und wähle „Ergebnis prüfen“, bevor du die Runde beendest.",
        ],
        [
          "7. Den Bildschirm teilen",
          "Unter „Mehr Funktionen“ öffnest du das TV-Fenster. Für persönliche Handyansichten wähle „Geräte“ und „Portal online öffnen“. Teile den Link vertraulich. Am Handy wählst du „Mit Spielabend verbinden“. Vergleiche beide Codes und tippe nur bei Übereinstimmung auf „Freigeben“. Ordne den persönlichen Zugriff nur der passenden Person zu. Übernimm Rückmeldungen einzeln. Für die Tageswertung mit Namen ist eine eigene Freigabe nötig.",
        ],
        [
          "8. Den Abend auswerten",
          "Unter „Wertung“ siehst du vorläufig auch die Platzpunkte, die den Verbliebenen schon sicher sind. In einer einzelnen Runde ohne Punkte zählt für die Einzelwertung nur der erreichte Platz. Sonst entscheiden Punkte, Siege, K. o. und die beste Platzierung in dieser Reihenfolge. Bei Gleichstand teilt ihr euch den Rang. Hier findest du Teams, Pokale, Archiv, Wiedergabe und Export als Bild oder CSV. Übernimm eine abgeschlossene Runde einmalig in die aktive Ligasaison. Die Liga vergibt eigene Platzpunkte und übernimmt die Rundenboni.",
        ],
      ],
      guide: "/blog/poker-chips-guide",
      guideTitle: "So verteilst du die Chips",
    },
    en: {
      title: "A poker night without money",
      intro:
        "Who is coming, where is everyone sitting and who wins the night? Choose Game night to play for places or points with 2 to 96 people. Your regular tournament stays separate.",
      sections: [
        [
          "1. Try it out",
          "Choose Game night in the wizard or under Basics. In Round, Watch demo plays a sample round without changing your scores. If you only need blinds and a timer, choose Instant clock.",
        ],
        [
          "2. Fill the seats",
          "In Plan, set the date, duration, location and seats. Share an invitation or download a calendar file. Monthly games on the 31st move to the last day of shorter months. Separate names with commas or line breaks and choose Add as attending. Check the waiting list and mark players present on arrival. Use matching team names to score as a team.",
        ],
        [
          "3. Check chips and timing",
          "Open Chip case in More tools. Enter the denominations and counts, then check the starting stacks and reserve. In Clock, build a blind schedule for a duration or target finish and set a dinner break.",
          "kit",
        ],
        [
          "4. Choose how to score",
          "Select Set up round. Choose Places only for a round without points, or open Points, prizes and bonuses to set the scoring rules. In a points knockout, knocking someone out earns points. Mystery points reveal a draw at each knockout. Correcting a mistake keeps the value of the draw.",
        ],
        [
          "5. Choose a format",
          "In the heads-up bracket, select the winner of each match. Byes fill gaps in the draw. In a shootout, one winner per table reaches the final. A qualifier awards seats in a later round. In Timed tournament, set Time limit in minutes independently of the invitation and blind schedule. You can list non-cash prizes or add a last longer challenge.",
          "bracket",
        ],
        [
          "6. Play the round",
          "Check the seats and select Start round. The clock begins at level 1, at the scheduled time if set. In Round, record eliminations. If time runs out during a hand, finish it. If needed, choose Record final hand, enter the elimination and select Back to chip count. Enter the remaining chip counts. Use the arrows to order tied players and check Tie-break confirmed. Reloading keeps the counts and order. Confirm any tie-break again after a reload and select Review result before finishing the round.",
        ],
        [
          "7. Share a screen",
          "Use More tools to open the TV window. For individual phone views, choose Devices and Open portal online. Share the link privately. On the phone, tap Join game night. Check both codes and select Approve only if they match. Grant personal access only to the matching player. Review each response separately. Sharing the daily standings with names requires an extra step.",
        ],
        [
          "8. See who won",
          "Under Scores, the live standings include placement points the remaining players have already secured. For a single round without points, individual standings follow the finishing order. Otherwise, points, wins, knockouts and best finish decide the ranking, in that order. Tied players share a rank. You can also view team scores, trophies, the archive and replays or export an image or CSV. Each finished round can be recorded once in an active league season. The league applies its own placement points and keeps the round bonuses.",
        ],
      ],
      guide: "/blog/poker-chips-guide",
      guideTitle: "How to divide your chips",
    },
  },
  "tv-modus": {
    shot: "tv",
    de: {
      title: "Poker-Timer im TV-Modus",
      intro:
        "Ein Blick auf den Fernseher genügt für die Restzeit und die nächsten Blinds. Stell selbst ein, welche Informationen deine Runde sieht.",
      sections: [
        [
          "Zweites Fenster öffnen",
          "Drücke im Spiel T oder wähle unter „Teilen / Anzeigen“ die Option „Zweites Fenster öffnen“. Ziehe es auf den angeschlossenen Fernseher oder Beamer. Erlaube bei Bedarf Pop-ups. Diese Variante funktioniert nach der Erstinstallation auch offline.",
        ],
        [
          "Vier Layouts zur Auswahl",
          "Öffne über das Zahnrad „TV / Display“. Bei „Standard“ teilt sich die Uhr den Bildschirm mit Zusatzinfos. „Kompakt“ lässt mehr Platz für die Tabelle, „Ultra Large“ vergrößert die Uhr. „Nur Timer“ blendet die Zusatzansichten aus.",
        ],
        [
          "Ansichten auswählen",
          "Wähle unter „TV / Display“ die Ansichten für Spieler, Statistik, Auszahlung, Blinds, Chips, Sitzplan, Liga und Saisonhighlights. Fehlen überall Daten, erscheint der Blindplan. Eine Sponsorenfolie und Side-Pots können automatisch hinzukommen.",
        ],
        [
          "Wechsel steuern",
          "Stelle das Intervall auf 5 bis 60 Sekunden. Voreingestellt sind 15 Sekunden. Mit P pausierst du den Wechsel. Mit den Pfeilen wechselst du selbst die Ansicht.",
        ],
        [
          "Ein eigenes Gerät verbinden",
          "Für die Kopplung eines Smart-TVs oder Tablets mit eigenem Browser brauchst du Internet. Wähle „Geräte online verbinden“ und nutze die Einladung unter „Auf anderem Gerät anzeigen“. Prüfe den Kurzcode und bestätige am Hauptgerät. Private Buchungen bleiben dort.",
        ],
        [
          "Vom Empfang bis zum Podium",
          "Wähle im Spielabend unter „Mehr Funktionen“ die TV-Anzeige. Begrüße die Gäste, zeige die ausgelosten Plätze und schalte zur Uhr oder zur Wertung um. Prüfe vorab, welche Namen und Ergebnisse alle im Raum sehen dürfen.",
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
          "Open TV / Display using the gear icon. Standard splits the screen between the clock and extra information. Compact makes room for stats. Ultra Large enlarges the clock. Timer Only hides extra screens.",
        ],
        [
          "Pick the screens",
          "Select players, statistics, payouts, blinds, chips, seating, league standings and season highlights. If none have data, you see the blind schedule. A sponsor slide and side pots can appear automatically.",
        ],
        [
          "Control rotation",
          "Set the interval from 5 to 60 seconds. The default is 15 seconds. Press P to pause rotation or use the arrows to switch screens yourself.",
        ],
        [
          "Connect a separate device",
          "For a smart TV or tablet with its own browser, select Connect devices online. Open the invitation under Display on another device. Verify the short code and approve on the host. This requires internet access. Private transactions stay off the TV.",
        ],
        [
          "From arrival to the podium",
          "In Game night, select TV display under More tools. Welcome the group, show the shuffled seats, then switch to the clock or scores. Check which names and results everyone in the room may see.",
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
          "Öffne im Spiel „Teilen / Anzeigen“ und dann „Geräte online verbinden“. Scanne unter „Mit Smartphone steuern“ den QR-Code oder öffne den Einladungslink. Jedes einzeln gekoppelte Gerät braucht eine eigene Einladung. Dafür brauchst du Internet.",
        ],
        [
          "Rolle und Kurzcode prüfen",
          "Prüfe Rolle und Kurzcode auf beiden Geräten und bestätige am Hauptgerät. Mit „Steuerung“ verwaltest du Timer und Spieler. Die „Kasse“ kann offene Beträge vollständig als Barzahlung buchen. Teilzahlungen und Korrekturen erfasst du am Hauptgerät.",
        ],
        [
          "Spieler verwalten",
          "Klappe die Spielerliste auf, um ein Ausscheiden, einen Rebuy oder ein Add-on zu erfassen. Das letzte Ausscheiden bestätigst du am Hauptgerät.",
        ],
        [
          "Zuschauer einladen",
          "Wähle nach dem Start der Online-Kopplung „Zuschauerlink freigeben“. Gäste öffnen den Link oder QR-Code und tippen auf „Live zusehen“. Bis zu acht Geräte können gleichzeitig zuschauen. Wer den Link hat, kann ohne Einzelbestätigung beitreten. Namen, Buchungen und Steuerung bleiben privat. Schalte den Link ab, um alle Zuschauer zu trennen.",
        ],
        [
          "Zugriff beenden",
          "Trenne einzelne Geräte oder beende die Online-Kopplung. Nach einem Neustart des Hauptgeräts brauchst du neue Einladungen.",
        ],
        [
          "Ein Handy pro Aufgabe",
          "Im Spielabend öffnest du unter „Geräte“ das Spielerportal für bis zu 16 Geräte. Vergleiche jeden Code und vergib eine Rolle. Die Zeitassistenz bedient Start und Pause. Die Tischassistenz meldet die Hand ihres Tisches als beendet.",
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
          "During play open Share / Display and choose Connect devices online. Scan the QR code on your phone or open the invitation link. Use a separate invitation for each individually paired device. Pairing requires internet access.",
        ],
        [
          "Check the role and short code",
          "Check the role and short code on both devices and approve on the host. Controllers manage the timer and players. The cashier can record the full outstanding amount as a cash payment. Record partial payments and corrections on the host.",
        ],
        [
          "Manage players",
          "Expand the roster to record an elimination, rebuy or add-on. Confirm the final elimination on the host.",
        ],
        [
          "Invite spectators",
          "Start online pairing and choose Enable spectator link. Guests open the link and tap Watch live. Up to eight devices can watch simultaneously. Anyone with the link or QR code can join without individual approval. Names, transactions and controls stay private. Disable the link to disconnect all viewers.",
        ],
        [
          "End access",
          "Disconnect a single device or end online pairing. Restarting the host invalidates old invitations.",
        ],
        [
          "One phone per task",
          "In Game night, open Devices to connect up to 16 devices through the player portal. Compare each code and assign a role. A timekeeper can start and pause the clock. A table assistant can mark a hand complete for their table.",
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
          "Unter „Statistiken“ kannst du Namen korrigieren oder doppelte Profile zusammenführen. Prüfe die Vorschau. Kommen beide Namen im selben Turnier, Spielstand oder Spieltag vor, sperrt die App die Zuordnung. Du kannst sie später lösen. Die Originalergebnisse bleiben erhalten.",
        ],
        [
          "Tabelle weitergeben",
          "Drucke die gewählte Tabelle, exportiere sie als CSV oder PDF oder teile die Wertung per QR-Code. Persönliche Notizen bleiben aus der geteilten Ligadatei heraus.",
        ],
        [
          "Spielabend in die Liga übernehmen",
          "Öffne unter „Wertung“ eine abgeschlossene Runde und wähle „In eine Liga übernehmen“. Bestätige die richtige Liga. Die aktive Saison erhält einmalig einen Spieltag ohne Beträge. Die Liga vergibt ihre eigenen Platzpunkte und übernimmt die Boni der Runde.",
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
          "In Statistics you can correct names or merge duplicates. Check the preview first. The app blocks matches if both names appear in the same tournament, saved game or league game day. You can unlink profiles later. Original results stay intact.",
        ],
        [
          "Share standings",
          "Print the chosen table, export a CSV or PDF or share standings via QR code. Personal notes stay out of shared league files.",
        ],
        [
          "Record a game night in your league",
          "Under Scores, open a completed round and choose Record in a league. Confirm the league to add a game day with no amounts to its active season. Each round can be recorded once. The league applies its own placement points and keeps the round bonuses.",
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
          "Öffne unter „Struktur“ den Blindgenerator. Wähle Schnell, Normal oder Langsam. Unter „Nach Endzeit“ stellst du die „Ziel-Dauer“ auf 60 bis 480 Minuten. Wann das Turnier endet, hängt vom Spielverlauf ab.",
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
        [
          "Wenn die Pizza um acht kommt",
          "Plane unter „Uhr“ nach Dauer oder Zielzeit. Eine feste Essenspause ersetzt die übrigen Pausen. Für ein verbindliches Ende mit Chipzählung stellst du das Zeitlimit direkt im „Zeitturnier“ ein. Geplante Pausen zählen mit. Wenn du die Uhr von Hand anhältst, pausiert auch das Zeitlimit.",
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
          "Open the generator under Structure. Pick fast, normal or slow, or enter a target duration of 60 to 480 minutes. The actual finish time depends on play.",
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
        [
          "When dinner arrives at eight",
          "In Game night, open Clock and plan by duration or target finish. A fixed dinner break replaces other breaks. For a hard stop with a chip count, set the time limit in Timed tournament. Scheduled breaks count towards that limit. Pausing the clock manually pauses the time limit too.",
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
          "Verteile die verbliebenen Anteile und prüfe die Summe. Platzierungen bereits ausgeschiedener Spieler bleiben berücksichtigt. Ein bestätigter Deal beendet das Turnier. Buche ausgezahlte Beträge anschließend separat unter „Abrechnung“.",
        ],
        [
          "Wenn ihr um Punkte spielt",
          "Im Spielabend gibt es keinen Preispool für einen Deal. Legt vor dem Start fest, welche Plätze Punkte erhalten. Beim Zeitturnier entscheiden die bestätigten Chipstände und bei Gleichstand die von euch festgelegte Reihenfolge.",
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
          "Adjust shares and verify the total. Eliminated players keep their allocated shares. Confirming a deal ends the tournament. Record the actual payments separately in the settlement view.",
        ],
        [
          "When you play for points",
          "There is no prize pool to split in Game night. Agree on the scoring places before starting. Timed tournaments use confirmed chip counts and your chosen order to resolve ties.",
        ],
      ],
      guide: "/blog/icm-erklaert",
      guideTitle: "Explore ICM examples",
    },
  },
};
