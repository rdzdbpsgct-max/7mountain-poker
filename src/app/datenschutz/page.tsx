import Link from "next/link";

export const metadata = {
  title: "Datenschutz | 7Mountain Poker",
  description: "Datenschutzhinweise für Website und Turnier-App zu Hosting, lokalem Speicher, Messdiensten, Freigaben und der Kopplung von Geräten.",
  alternates: {
    canonical: "/datenschutz",
  },
};

export default function DatenschutzPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto max-w-3xl px-4 py-4 flex flex-wrap gap-3 items-center justify-between">
          <Link href="/" className="text-lg font-bold text-foreground hover:text-emerald transition-colors">
            <span className="text-foreground">♠</span>{" "}
            <span className="text-foreground">♥</span>{" "}
            <span className="font-black">7Mountain Poker</span>{" "}
            <span className="text-foreground">♦</span>{" "}
            <span className="text-foreground">♣</span>
          </Link>
          <nav className="flex gap-4 text-sm [&>a]:inline-flex [&>a]:min-h-11 [&>a]:items-center">
            <Link href="/impressum" className="text-muted hover:text-foreground transition-colors">Impressum</Link>
            <Link href="/datenschutz" className="text-emerald font-semibold">Datenschutz</Link>
          </nav>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-3xl px-4 py-12 [overflow-wrap:anywhere] hyphens-auto">
        <h1 className="text-3xl sm:text-4xl font-black text-foreground mb-2">Datenschutzerklärung</h1>
        <p className="text-muted mb-10">Stand Dezember 2026 · Website und Turnier-App</p>

        <Section title="1. Überblick">
          <InfoBox>
            <p>
              Die Website informiert über 7Mountain Poker und misst ihre Reichweite.
              Die Turnier-App funktioniert ohne Konto. Sie speichert Spielstände auf
              Ihrem Gerät. Sie entscheiden, ob Sie Daten teilen oder Geräte verbinden.
              Beim Online-Aufruf fallen bei beiden Angeboten technische Verbindungsdaten an.
            </p>
          </InfoBox>
        </Section>

        <Section title="2. Verantwortlicher">
          <address className="not-italic rounded-lg border border-border/50 border-l-4 border-l-emerald bg-surface/40 px-5 py-4 leading-8 text-foreground/80">
            Michael Prill<br />
            Im Schönblick 31a<br />
            53604 Bad Honnef<br />
            E-Mail: <a href="mailto:sevenmountainpoker@icloud.com" className="text-emerald hover:underline">sevenmountainpoker@icloud.com</a>
          </address>
        </Section>

        <Section title="3. Welche Daten werden erhoben?">
          <h3 className="text-base font-semibold text-foreground/90 mt-4 mb-2">3.1 Hosting</h3>
          <p>
            Vercel Inc. (USA) liefert die Website 7mountain-poker.vercel.app und die App
            7mountainpoker.vercel.app aus. Die zweite App-Adresse rdzdbpsgct-max.github.io/7MountainPoker/
            läuft über GitHub Pages. Beim Online-Abruf erhält der jeweilige Anbieter
            technische Daten wie IP-Adresse, Zeitpunkt, angeforderte Adresse und Browsertyp.{" "}
            <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection" className="text-emerald hover:underline">GitHub Pages protokolliert IP-Adressen</a>{" "}
            zu Sicherheitszwecken. Grundlage für die Bereitstellung und den Schutz vor
            Missbrauch ist das berechtigte Interesse am sicheren Betrieb (Art. 6 Abs. 1 lit. f DSGVO).
          </p>
          <p className="mt-2">
            Die Anbieter können Daten in den USA verarbeiten. Hinweise zu Speicherung,
            Löschung und Übermittlung finden Sie bei{" "}
            <a href="https://vercel.com/legal/privacy-policy" className="text-emerald hover:underline">Vercel</a>{" "}
            (siehe auch das <a href="https://vercel.com/legal/dpa" className="text-emerald hover:underline">Data Processing Agreement</a>) und{" "}
            <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" className="text-emerald hover:underline">GitHub</a>.
          </p>

          <h3 className="text-base font-semibold text-foreground/90 mt-6 mb-2">3.2 Lokale Daten</h3>
          <p>
            Die Website merkt sich Ihre Sprachwahl im lokalen Browser-Speicher.
            Die App nutzt IndexedDB und localStorage für Einstellungen, Spielernamen,
            Profilzuordnungen, Spielstände, Ergebnisse, Ligen und lokale Nutzungszähler.
            Der Offline-Speicher enthält Programmdateien und gegebenenfalls heruntergeladene
            Ansagen. Zweck ist der lokale Betrieb mit Wiederaufnahme (Art. 6 Abs. 1 lit. f DSGVO).
          </p>
          <p className="mt-2">
            Die Daten bleiben im jeweiligen Browserprofil, bis sie überschrieben oder
            gelöscht werden. Auch der Browser kann sie entfernen. Jede App-Adresse hat
            ihren eigenen Speicher. Sie können die Websitedaten dort löschen.
            Heruntergeladene Sicherungen und bereits geteilte Kopien müssen Sie separat entfernen.
          </p>

          <h3 className="text-base font-semibold text-foreground/90 mt-6 mb-2">3.3 Reichweitenmessung und Fehlerberichte</h3>
          <p>
            Die Website nutzt{" "}
            <a href="https://vercel.com/docs/analytics/privacy-policy" className="text-emerald hover:underline">Vercel Web Analytics</a>{" "}
            für Statistiken über Seitenaufrufe, Länder und Gerätetypen.
            Vercel bildet aus Anfragedaten eine kurzlebige Kennung ohne Tracking-Cookies.
            Die Messung dient der Verbesserung der Website (Art. 6 Abs. 1 lit. f DSGVO).
          </p>
          <p className="mt-2">
            In der App ist die externe Messung standardmäßig ausgeschaltet.
            Die Datenschutzhinweise in der Turniervorbereitung zeigen, welche Dienste für
            die geöffnete Version aktiviert sind. Je nach Konfiguration erfassen Vercel
            Web Analytics und Speed Insights Nutzung und Ladezeiten. Bei eingeschalteter
            Fehlerdiagnose erhält <a href="https://sentry.io/privacy/" className="text-emerald hover:underline">Sentry</a>{" "}
            technische Fehlerberichte mit Version und Fehlerstelle. Die App filtert
            Fehlermeldung, Seitenadresse und Spielerdaten aus diesen Berichten.
          </p>

          <h3 className="text-base font-semibold text-foreground/90 mt-6 mb-2">3.4 Freigaben und Zweitgeräte</h3>
          <p>
            Exporte, QR-Codes und Teilen-Links können Namen, Ergebnisse und weitere
            ausgewählte Angaben enthalten. Bei Datenlinks stehen die Inhalte im Adressteil
            nach dem Rautenzeichen. Wer eine Kopie hat, kann sie lesen und weitergeben.
            Geben Sie solche Inhalte nur an die vorgesehenen Empfänger weiter.
          </p>
          <p className="mt-2">
            Beim Start der Online-Kopplung vermittelt{" "}
            <a href="https://peerjs.com/client/getting-started" className="text-emerald hover:underline">PeerJS</a>{" "}
            Verbindungsdaten. WebRTC nutzt Google STUN und bei Bedarf Relay-Server von
            PeerJS (TURN in der EU oder den USA). Den Diensten und den verbundenen Geräten
            können IP-Adressen bekannt werden. Bei einer Weiterleitung laufen die
            verschlüsselten Daten über den Relay-Server. Das lokale TV-Fenster auf
            demselben Gerät benötigt diese Vermittlung nicht.
          </p>
          <p className="mt-2">
            Bei der Einzelkopplung bestimmen Rolle und Bestätigung am Hauptgerät, welche
            Angaben sichtbar sind, etwa Namen, Spielstände oder offene Beträge.
            Sie können einzelne Geräte trennen. Bei einer Zuschauerfreigabe kann jeder
            mit dem Link ohne Einzelbestätigung Uhr, Blinds, Ante, Pausen und Spielerzahlen
            sehen. Beenden Sie die Freigabe am Hauptgerät, um den Link zu sperren.
          </p>

          <h3 className="text-base font-semibold text-foreground/90 mt-6 mb-2">3.5 Externe Spenden-/Zahlungsdienste</h3>
          <p>
            Auf der Seite <em>Unterstützen</em> sowie im Footer befinden sich freiwillige
            Spenden-Links zu externen Diensten (<strong>Buy Me a Coffee</strong>, ggf.{" "}
            <strong>PayPal</strong>). Diese Inhalte sind <strong>nicht eingebettet</strong> —
            es handelt sich um einfache Weiterleitungs-Links. Erst wenn Sie einen solchen Link
            anklicken, gelangen Sie auf die Website des jeweiligen Anbieters, der dann
            eigenverantwortlich Daten verarbeitet. Auf dieser Website selbst werden durch die
            Links keine Cookies gesetzt und keine Daten an die Anbieter übertragen.
          </p>
          <p className="mt-2">
            Für die Verarbeitung auf den Zielseiten gelten ausschließlich deren
            Datenschutzbestimmungen:{" "}
            <a href="https://www.buymeacoffee.com/privacy-policy" target="_blank" rel="noopener" className="text-emerald hover:underline">
              Buy Me a Coffee
            </a>{" "}·{" "}
            <a href="https://www.paypal.com/de/legalhub/privacy-full" target="_blank" rel="noopener" className="text-emerald hover:underline">
              PayPal
            </a>. Beide Anbieter können Daten in die USA übermitteln. Spenden erfolgen
            freiwillig und ohne Gegenleistung.
          </p>
        </Section>

        <Section title="4. Kontaktaufnahme per E-Mail">
          <p>
            Wenn Sie mir per E-Mail schreiben, werden Ihre Angaben (E-Mail-Adresse,
            Nachrichteninhalt) zum Zweck der Bearbeitung Ihrer Anfrage gespeichert.
            Diese Daten gebe ich nicht ohne Ihre Einwilligung weiter.
          </p>
          <p className="mt-2">
            <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO (berechtigtes
            Interesse an der Beantwortung von Anfragen). Soweit eine Anfrage auf den
            Abschluss eines Vertrages gerichtet ist, gilt zusätzlich Art. 6 Abs. 1 lit. b
            DSGVO.
          </p>
          <p className="mt-2">
            <strong>Speicherdauer:</strong> Die Daten werden gelöscht, sobald die Anfrage
            abschließend bearbeitet ist und keine gesetzliche Aufbewahrungspflicht
            entgegensteht (in der Regel nach spätestens 3 Jahren).
          </p>
        </Section>

        <Section title="5. Ihre Rechte (DSGVO)">
          <p className="mb-3">Sie haben gegenüber mir folgende Rechte bezüglich Ihrer personenbezogenen Daten:</p>
          <InfoBox>
            <p>
              <strong>Auskunft</strong> (Art. 15) ·{" "}
              <strong>Berichtigung</strong> (Art. 16) ·{" "}
              <strong>Löschung</strong> (Art. 17) ·{" "}
              <strong>Einschränkung der Verarbeitung</strong> (Art. 18) ·{" "}
              <strong>Datenübertragbarkeit</strong> (Art. 20) ·{" "}
              <strong>Widerspruch</strong> (Art. 21)
            </p>
          </InfoBox>
          <p className="mt-3">
            Zur Ausübung Ihrer Rechte wenden Sie sich bitte an:{" "}
            <a href="mailto:sevenmountainpoker@icloud.com" className="text-emerald hover:underline">sevenmountainpoker@icloud.com</a>
          </p>
          <p className="mt-2">
            Ferner haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu
            beschweren. Die zuständige Aufsichtsbehörde für NRW ist:<br />
            <strong>Landesbeauftragte für Datenschutz und Informationsfreiheit NRW</strong><br />
            Postfach 20 04 44, 40102 Düsseldorf ·{" "}
            <a href="https://www.ldi.nrw.de" target="_blank" rel="noopener" className="text-emerald hover:underline">www.ldi.nrw.de</a>
          </p>
        </Section>

        <Section title="6. Datensicherheit">
          <p>
            Die Website wird über HTTPS (TLS/SSL) ausgeliefert. Die Datenübertragung
            zwischen Ihrem Browser und dem Hosting-Server ist damit verschlüsselt.
          </p>
        </Section>

        <Section title="7. Aktualität und Änderungen">
          <p>
            Diese Erklärung wird bei Änderungen der technischen Umsetzung oder
            der rechtlichen Rahmenbedingungen angepasst. Die aktuelle Fassung finden
            Sie auf dieser Seite.
          </p>
        </Section>

        {/* Back link */}
        <div className="mt-16 pt-8 border-t border-border/50 text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-emerald hover:underline font-semibold">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 4l-4 4 4 4" /></svg>
            Zurück zur Startseite
          </Link>
        </div>
      </main>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold text-emerald mb-3 pb-2 border-b border-border/40">{title}</h2>
      <div className="text-foreground/80 leading-relaxed">{children}</div>
    </div>
  );
}

function InfoBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border/50 bg-surface/40 px-5 py-4 my-3">
      {children}
    </div>
  );
}
