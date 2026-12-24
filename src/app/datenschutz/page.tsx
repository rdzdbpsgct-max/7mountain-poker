import { SUPPORT_LINKS } from "@/lib/support";
import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Datenschutz | 7Mountain Poker",
  description: "Datenschutzhinweise für Website und Turnier-App zu Hosting, lokalem Speicher, Messdiensten, Freigaben und der Kopplung von Geräten.",
  alternates: {
    canonical: "/datenschutz",
  },
};

export default function DatenschutzPage() {
  return (
    <LegalPage
      title={{ de: "Datenschutzerklärung", en: "Privacy policy" }}
      translation={<EnglishTranslation />}
    >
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
            Für den Spielabend kommen je nach Eingabe Termine, Orte, Hausregeln,
            Gästelisten, Antworten, Anwesenheit, Teams, Chipbestände, Rundenverläufe
            und Punktestände hinzu.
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

          <p className="mt-2">
            Das Spielerportal im Spielabend ist freiwillig und nutzt die Online-Kopplung.
            Der Einladungslink enthält im Abschnitt <code>#club=</code> die Verbindungskennung
            und einen Zugangsschlüssel. Teilen Sie Link oder QR-Code nur mit Ihren Gästen.
            Eine Anfrage zeigt zunächst einen Vergleichscode. Vergleichen Sie die Codes
            auf beiden Geräten, bevor Sie die Rolle am Hauptgerät freigeben.
          </p>
          <p className="mt-2">
            Freigegebene Geräte erhalten Uhr, Blinds und Spielerzahl. Weisen Sie ein Gerät
            nur der zugehörigen Person zu, damit es deren Namen, Platz und Punkte anzeigen
            kann. Titel und Termin sowie die Tageswertung mit Namen lassen sich gesondert
            für alle freigegebenen Geräte einschalten. Eine Rückmeldung mit Namen und
            Teilnahmewunsch geht an die Turnierleitung, die sie einzeln übernehmen kann.
            Die Tischassistenz kann den Abschluss einer Hand am zugewiesenen Tisch melden,
            die Zeitassistenz die Uhr starten und pausieren.
          </p>
          <p className="mt-2">
            Ein neuer Link sperrt den bisherigen Link und offene Anfragen. Bereits
            freigegebene Geräte bleiben verbunden. Entziehen Sie die Freigabe am
            Hauptgerät oder schließen Sie das Portal, um alle Verbindungen zu beenden.
            Prüfen Sie beim Teilen von Einladungen, Kalenderdateien, Ergebnisbildern
            und Tabellen, welche Angaben andere Personen erhalten.
          </p>

          <h3 className="text-base font-semibold text-foreground/90 mt-6 mb-2">3.5 Externe Spenden-/Zahlungsdienste</h3>
          <p>
            Auf der Startseite und unter <em>Unterstützen</em> finden Sie externe Links
            für freiwillige Beiträge. Die Zahlungsdienste sind nicht eingebettet.
            Erst wenn Sie einen Link öffnen, gelangen Sie zur Website des Anbieters.
            Dort verarbeitet er Daten in eigener Verantwortung.
          </p>
          <p className="mt-2">
            Bitte beachten Sie die Datenschutzhinweise von{" "}
            <a href="https://buymeacoffee.com/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-emerald hover:underline">
              Buy Me a Coffee
            </a>
            {SUPPORT_LINKS.paypal && (
              <>
                {" "}und{" "}
                <a href="https://www.paypal.com/de/legalhub/privacy-full" target="_blank" rel="noopener noreferrer" className="text-emerald hover:underline">
                  PayPal
                </a>
              </>
            )}. Dabei können Daten in die USA übermittelt werden. Beiträge erfolgen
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
    </LegalPage>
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

function EnglishTranslation() {
  return (
    <>
      <p className="text-muted mb-10">As of December 2026 · Website and tournament app</p>

      <Section title="1. Overview">
        <InfoBox>
          <p>
            The website provides information about 7Mountain Poker and measures its reach.
            The tournament app works without an account. It stores game progress on your
            device. You decide whether to share data or connect devices. Both services
            receive technical connection data when you access them online.
          </p>
        </InfoBox>
      </Section>

      <Section title="2. Data controller">
        <address className="not-italic rounded-lg border border-border/50 border-l-4 border-l-emerald bg-surface/40 px-5 py-4 leading-8 text-foreground/80">
          Michael Prill<br />
          Im Schönblick 31a<br />
          53604 Bad Honnef<br />
          Email <a href="mailto:sevenmountainpoker@icloud.com" className="text-emerald hover:underline">sevenmountainpoker@icloud.com</a>
        </address>
      </Section>

      <Section title="3. What data is collected?">
        <h3 className="text-base font-semibold text-foreground/90 mt-4 mb-2">3.1 Hosting</h3>
        <p>
          Vercel Inc. (USA) hosts the website 7mountain-poker.vercel.app and the app
          7mountainpoker.vercel.app. GitHub Pages hosts the second app address,
          rdzdbpsgct-max.github.io/7MountainPoker/. When you access either service online,
          the respective provider receives technical data such as your IP address,
          the time, the requested address and your browser type.{" "}
          <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection" className="text-emerald hover:underline">GitHub Pages logs IP addresses</a>{" "}
          for security purposes. Providing these services and protecting them from abuse
          are based on the legitimate interest in secure operation (Article 6(1)(f) GDPR).
        </p>
        <p className="mt-2">
          The providers may process data in the USA. For information on storage,
          deletion and transfers, see{" "}
          <a href="https://vercel.com/legal/privacy-policy" className="text-emerald hover:underline">Vercel</a>{" "}
          (see also the <a href="https://vercel.com/legal/dpa" className="text-emerald hover:underline">Data Processing Agreement</a>) and{" "}
          <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" className="text-emerald hover:underline">GitHub</a>.
        </p>

        <h3 className="text-base font-semibold text-foreground/90 mt-6 mb-2">3.2 Local data</h3>
        <p>
          The website remembers your language preference in local browser storage.
          The app uses IndexedDB and localStorage for settings, player names, profile
          assignments, game progress, results, leagues and local usage counters.
          Depending on what you enter in Game night, it also stores dates, venues,
          house rules, guest lists, responses, attendance, teams, chip inventories,
          round histories and scores. Offline storage contains program files and any
          announcements you have downloaded. The purpose is to allow local use and
          to resume play (Article 6(1)(f) GDPR).
        </p>
        <p className="mt-2">
          Data remains in the respective browser profile until overwritten or deleted.
          The browser can also remove it. Each app address has its own storage.
          You can delete the site data there. You must remove downloaded backups
          and copies already shared separately.
        </p>

        <h3 className="text-base font-semibold text-foreground/90 mt-6 mb-2">3.3 Audience measurement and error reports</h3>
        <p>
          The website uses{" "}
          <a href="https://vercel.com/docs/analytics/privacy-policy" className="text-emerald hover:underline">Vercel Web Analytics</a>{" "}
          for statistics on page views, countries and device types. Vercel uses
          request data to generate a short-lived identifier without tracking cookies.
          The purpose is to improve the website (Article 6(1)(f) GDPR).
        </p>
        <p className="mt-2">
          External measurement is disabled by default in the app. The privacy information
          in tournament setup shows which services are enabled for the version you are
          using. Depending on the configuration, Vercel Web Analytics and Speed Insights
          collect usage and loading time data. When error diagnostics are enabled,{" "}
          <a href="https://sentry.io/privacy/" className="text-emerald hover:underline">Sentry</a>{" "}
          receives technical reports with the version and the location of the error.
          The app filters the error message, page address and player data out of these reports.
        </p>

        <h3 className="text-base font-semibold text-foreground/90 mt-6 mb-2">3.4 Sharing and additional devices</h3>
        <p>
          Exports, QR codes and sharing links may include names, results and other selected
          information. Data links store their contents in the part of the address after
          the hash sign. Anyone with a copy can read and forward it. Share such content
          only with its intended recipients.
        </p>
        <p className="mt-2">
          When you start online pairing,{" "}
          <a href="https://peerjs.com/client/getting-started" className="text-emerald hover:underline">PeerJS</a>{" "}
          facilitates the exchange of connection details. WebRTC uses Google STUN and,
          if necessary, PeerJS relay servers (TURN in the EU or the USA). IP addresses
          may become known to the services and the devices involved. When a relay is
          used, encrypted data travels through the relay server. The local TV window
          on the same device does not require this intermediary.
        </p>
        <p className="mt-2">
          For individual pairing, the role and approval on the main device determine
          what is visible, such as names, game progress or outstanding amounts.
          You can disconnect individual devices. When spectator sharing is enabled,
          anyone with the link can see the clock, blinds, ante, breaks and player
          counts without individual approval. End sharing on the main device to
          disable the link.
        </p>
        <p className="mt-2">
          The player portal in Game night is optional and uses online pairing.
          The <code>#club=</code> section of the invitation link contains a connection
          identifier and an access key. Share the link or QR code only with your guests.
          A request initially displays a verification code. Compare the codes on both
          devices before approving the role on the main device.
        </p>
        <p className="mt-2">
          Approved devices receive the clock, blinds and player count. Assign a device
          only to the appropriate person so it can display their name, seat and points.
          The title and date and the daily standings with names can be enabled separately
          for all approved devices. A response with a name and attendance preference
          goes to the organiser, who can accept it individually. A table assistant can
          report a completed hand at the assigned table. A timekeeper can start and
          pause the clock.
        </p>
        <p className="mt-2">
          A new link invalidates the previous link and pending requests. Devices
          already approved remain connected. Revoke access on the main device or
          close the portal to end all connections. When sharing invitations, calendar
          files, result images and tables, check what other people will receive.
        </p>

        <h3 className="text-base font-semibold text-foreground/90 mt-6 mb-2">3.5 External donation and payment services</h3>
        <p>
          The home page and <em>Support</em> page contain external links for voluntary
          contributions. Payment services are not embedded. You reach the provider’s
          website only when you open a link. The provider processes data there under
          its own responsibility.
        </p>
        <p className="mt-2">
          Please see the privacy information provided by{" "}
          <a href="https://buymeacoffee.com/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-emerald hover:underline">
            Buy Me a Coffee
          </a>
          {SUPPORT_LINKS.paypal && (
            <>
              {" "}and{" "}
              <a href="https://www.paypal.com/de/legalhub/privacy-full" target="_blank" rel="noopener noreferrer" className="text-emerald hover:underline">
                PayPal
              </a>
            </>
          )}. Data may be transferred to the USA. Contributions are voluntary
          and made without receiving anything in return.
        </p>
      </Section>

      <Section title="4. Contact by email">
        <p>
          When you email me, your details (email address and message content) are
          stored to handle your enquiry. I will not share this data without your consent.
        </p>
        <p className="mt-2">
          <strong>Legal basis.</strong> Article 6(1)(f) GDPR applies because of the legitimate
          interest in responding to enquiries. Article 6(1)(b) GDPR also applies where
          the purpose of the enquiry is to enter into a contract.
        </p>
        <p className="mt-2">
          <strong>Retention period.</strong> The data is deleted once the enquiry has
          been fully handled and no statutory retention requirement prevents deletion
          (generally after no more than three years).
        </p>
      </Section>

      <Section title="5. Your rights under the GDPR">
        <p className="mb-3">You have the following rights in relation to your personal data held by me.</p>
        <InfoBox>
          <p>
            <strong>Access</strong> (Article 15) ·{" "}
            <strong>Rectification</strong> (Article 16) ·{" "}
            <strong>Erasure</strong> (Article 17) ·{" "}
            <strong>Restriction of processing</strong> (Article 18) ·{" "}
            <strong>Data portability</strong> (Article 20) ·{" "}
            <strong>Objection</strong> (Article 21)
          </p>
        </InfoBox>
        <p className="mt-3">
          To exercise your rights, please contact{" "}
          <a href="mailto:sevenmountainpoker@icloud.com" className="text-emerald hover:underline">sevenmountainpoker@icloud.com</a>.
        </p>
        <p className="mt-2">
          You also have the right to lodge a complaint with a data protection supervisory
          authority. The competent supervisory authority for North Rhine-Westphalia is
          the State Commissioner for Data Protection and Freedom of Information.<br />
          <strong lang="de">Landesbeauftragte für Datenschutz und Informationsfreiheit NRW</strong><br />
          Postfach 20 04 44, 40102 Düsseldorf ·{" "}
          <a href="https://www.ldi.nrw.de" target="_blank" rel="noopener" className="text-emerald hover:underline">www.ldi.nrw.de</a>
        </p>
      </Section>

      <Section title="6. Data security">
        <p>
          The website is served over HTTPS (TLS/SSL). Data transmission between your
          browser and the hosting server is therefore encrypted.
        </p>
      </Section>

      <Section title="7. Updates and changes">
        <p>
          This policy is updated when the technical implementation or the legal
          framework changes. You can find the current version on this page.
        </p>
      </Section>
    </>
  );
}
