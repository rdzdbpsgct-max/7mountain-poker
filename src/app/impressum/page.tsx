import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Impressum | 7Mountain Poker Tournament Timer",
  description: "Impressum und Angaben gemäß § 5 DDG für 7Mountain Poker Tournament Timer.",
  alternates: {
    canonical: "/impressum",
  },
};

export default function ImpressumPage() {
  return (
    <LegalPage
      title={{ de: "Impressum", en: "Legal notice" }}
      translation={<EnglishTranslation />}
    >
        <p className="text-muted mb-10">Angaben gemäß § 5 DDG (Digitale-Dienste-Gesetz)</p>

        <Section title="Verantwortlicher">
          <address className="not-italic rounded-lg border border-border/50 border-l-4 border-l-emerald bg-surface/40 px-5 py-4 leading-8 text-foreground/80">
            Michael Prill<br />
            Im Schönblick 31a<br />
            53604 Bad Honnef<br />
            Deutschland
          </address>
        </Section>

        <Section title="Kontakt">
          <InfoBox>
            <p>E-Mail: <a href="mailto:sevenmountainpoker@icloud.com" className="text-emerald hover:underline">sevenmountainpoker@icloud.com</a></p>
          </InfoBox>
        </Section>

        <Section title="Redaktionell verantwortlich">
          <p>Michael Prill (Anschrift wie oben)</p>
        </Section>

        <Section title="Hinweis zur Website">
          <p>
            Diese Website stellt eine kostenlose, nicht-kommerzielle Webanwendung
            (<em>7Mountain Poker – Tournament Timer</em>) zur privaten Nutzung bereit.
            Sie richtet sich an Privatpersonen, die Pokerturniere im privaten Rahmen
            organisieren möchten. Es werden keine entgeltlichen Leistungen erbracht und
            keine Verträge über die Website geschlossen.
          </p>
          <p className="mt-3">
            Die Seite „Unterstützen“ ermöglicht eine rein freiwillige Unterstützung der Weiterentwicklung ohne
            Gegenleistung. Hierdurch entsteht kein Vertrag und kein Anspruch auf eine
            bestimmte Leistung.
          </p>
          <p className="mt-3">
            Webapp: <a href="https://7mountainpoker.vercel.app" target="_blank" rel="noopener noreferrer" className="text-emerald hover:underline">7mountainpoker.vercel.app</a><br />
            Website: <a href="https://7mountain-poker.vercel.app" target="_blank" rel="noopener noreferrer" className="text-emerald hover:underline">7mountain-poker.vercel.app</a>
          </p>
        </Section>

        <Section title="Verbraucherstreitschlichtung">
          <p>
            Ich bin nicht bereit und
            nicht verpflichtet, an Streitbeilegungsverfahren vor einer
            Verbraucherschlichtungsstelle teilzunehmen.
          </p>
        </Section>

        <Section title="Haftung für Inhalte">
          <p>
            Für die eigenen Inhalte dieser Website bin ich nach den allgemeinen Gesetzen
            verantwortlich. Hinweise auf fehlerhafte oder rechtswidrige Inhalte können Sie
            an die oben genannte Kontaktadresse senden.
          </p>
        </Section>

        <Section title="Haftung für Links">
          <p>
            Die Website enthält Links zu externen Webseiten Dritter, auf deren Inhalte
            ich keinen Einfluss habe. Für die Inhalte der verlinkten Seiten ist stets der
            jeweilige Anbieter oder Betreiber verantwortlich. Zum Zeitpunkt der
            Verlinkung wurden die verlinkten Seiten auf mögliche Rechtsverstöße geprüft.
            Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne
            konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar.
          </p>
        </Section>

        <Section title="Urheberrecht">
          <p>
            Die durch den Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten
            unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung,
            Verbreitung und jede Art der Verwertung außerhalb der Grenzen des
            Urheberrechts bedürfen der schriftlichen Zustimmung des jeweiligen Autors
            bzw. Erstellers.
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
    <div className="rounded-lg border border-border/50 bg-surface/40 px-5 py-4">
      {children}
    </div>
  );
}

function EnglishTranslation() {
  return (
    <>
      <p className="text-muted mb-10">Information under Section 5 of the German Digital Services Act (DDG)</p>
      <Section title="Person responsible">
        <address className="not-italic rounded-lg border border-border/50 border-l-4 border-l-emerald bg-surface/40 px-5 py-4 leading-8 text-foreground/80">
          Michael Prill<br />
          Im Schönblick 31a<br />
          53604 Bad Honnef<br />
          Germany
        </address>
      </Section>

      <Section title="Contact">
        <InfoBox>
          <p>Email <a href="mailto:sevenmountainpoker@icloud.com" className="text-emerald hover:underline">sevenmountainpoker@icloud.com</a></p>
        </InfoBox>
      </Section>

      <Section title="Editorial responsibility">
        <p>Michael Prill (address as above)</p>
      </Section>

      <Section title="About this website">
        <p>
          This website provides a free, non-commercial web application
          (<em>7Mountain Poker – Tournament Timer</em>) for private use.
          It is intended for individuals who wish to organise private poker tournaments.
          No paid services are provided and no contracts are concluded through the website.
        </p>
        <p className="mt-3">
          The Support page allows you to contribute voluntarily to further development
          without receiving anything in return. This does not create a contract or
          entitle you to any particular service.
        </p>
        <p className="mt-3">
          Web app <a href="https://7mountainpoker.vercel.app" target="_blank" rel="noopener noreferrer" className="text-emerald hover:underline">7mountainpoker.vercel.app</a><br />
          Website <a href="https://7mountain-poker.vercel.app" target="_blank" rel="noopener noreferrer" className="text-emerald hover:underline">7mountain-poker.vercel.app</a>
        </p>
      </Section>

      <Section title="Consumer dispute resolution">
        <p>
          I am neither willing nor obliged to participate in dispute resolution
          proceedings before a consumer arbitration board.
        </p>
      </Section>

      <Section title="Liability for content">
        <p>
          I am responsible for my own content on this website under general law.
          You can report incorrect or unlawful content using the contact details above.
        </p>
      </Section>

      <Section title="Liability for links">
        <p>
          This website links to third-party websites whose content I cannot control.
          The respective provider or operator is always responsible for the content of
          the linked pages. When the links were created, the linked pages were checked
          for possible legal violations. Without specific indications of an infringement,
          it is unreasonable to expect the content of linked pages to be monitored continuously.
        </p>
      </Section>

      <Section title="Copyright">
        <p>
          The content and works created by the website operator on these pages
          are subject to German copyright law. Reproduction, adaptation, distribution
          and any use beyond the limits of copyright law require the written consent
          of the respective author or creator.
        </p>
      </Section>
    </>
  );
}
