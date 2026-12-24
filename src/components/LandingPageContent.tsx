"use client";

import Link from "next/link";
import { presets } from "@/lib/appRelease";
import { useState } from "react";
import { useLocale } from "@/hooks/useLocale";
import { highlights, shots } from "@/lib/features";
import { getTranslations, type Locale } from "@/lib/i18n";
import Navigation from "./Navigation";
import { Icon, Launch, type SymbolName } from "./Brand";
import HeroSection from "./HeroSection";
import ImageLightbox from "./ImageLightbox";
import SupportOptions from "./SupportOptions";

const icons = ["clock", "tv", "phone", "trophy"] as const;
const scenes = [
  { icon: "tv", shot: "tv", detail: 1 },
  { icon: "blinds", shot: "blinds", detail: 0 },
  { icon: "clock", shot: "timer", detail: 0 },
  { icon: "trophy", shot: "charts", detail: 3 },
  { icon: "users", shot: "watch", detail: 2 },
  { icon: "levels", shot: "night", detail: null },
] as const;
const guides = ["poker-turnier-planen", "poker-chips-guide", "poker-liga-organisieren"];
function Gallery({ locale }: { locale: Locale }) {
  const [index, select] = useState(0);
  const t = getTranslations(locale);
  const { shot, detail } = scenes[index];
  const [, title, body] = t.slides[index];
  return (
    <section id="einblicke" className="wrap block-section gallery">
      <h2>{t.gallery}</h2>
      <div className="switches" role="group" aria-label={t.gallery}>
        {scenes.map(({ icon }, i) => (
          <button key={icon} type="button" onClick={() => select(i)} aria-pressed={i === index}>
            <Icon name={icon} />
            {t.slides[i][0]}
          </button>
        ))}
      </div>
      <div className="showcase" id="tv-remote">
        <div className={"product product-" + shot}>
          <ImageLightbox key={shot} shot={shot} alt={shots[shot][locale]} locale={locale} />
          {shot === "tv" && (
            <ImageLightbox shot="remote" alt={shots.remote[locale]} locale={locale} />
          )}
        </div>
        <div className="explain" aria-live="polite">
          <h3>{title}</h3>
          <p>{body}</p>
          <Link href={detail === null ? "/features/spielabend" : "/features/" + highlights[detail]} className="more">
            {detail === null ? t.gameNight : t.highlights[detail]} <Icon name="arrow" />
          </Link>
          {shot === "tv" && (
            <Link href="/features/fernbedienung" className="more">
              {t.highlights[2]} <Icon name="arrow" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export default function LandingPageContent() {
  const { locale } = useLocale();
  const t = getTranslations(locale);
  const de = locale === "de";
  const s = t.support;
  return (
    <>
      <a className="skip" href="#main">
        {de ? "Zum Inhalt" : "Skip to content"}
      </a>
      <Navigation />
      <main id="main">
        <HeroSection locale={locale} />
        <div className="benefits" id="features">
          <div className="wrap">
            {highlights.map((slug, i) => (
              <Link key={slug} href={"/features/" + slug}>
                <Icon name={icons[i]} size={32} />
                <span>
                  <strong>{t.highlights[i]}</strong>
                  {t.captions[i]}
                </span>
              </Link>
            ))}
          </div>
        </div>
        <Gallery locale={locale} />
        <section id="quick-start" className="band">
          <div className="wrap block-section split" id="how-it-works">
            <div>
              <h2>{t.start}</h2>
              <p>{t.instructions}</p>
              <Link className="more" href="/features/spielabend">
                {t.gameNight} <Icon name="arrow" />
              </Link>
              <Launch locale={locale} />
            </div>
            <div className="formats">
              {presets.map(({ name, duration, minutes, chips }, i) => (
                <div className="preset" key={name}>
                  <span className="stacks" aria-hidden="true">
                    {Array.from({ length: i + 2 }, (_, j) => (
                      <i key={j} />
                    ))}
                  </span>
                  <div>
                    <h3>{name}</h3>
                    <span>
                      {minutes} {t.level} · {chips.toLocaleString(de ? "de-DE" : "en-US")} {t.stack}
                    </span>
                  </div>
                  <div>
                    <span>{t.speed}</span>
                    <strong>{duration} min</strong>
                  </div>
                </div>
              ))}
              <ImageLightbox shot="setup" locale={locale} alt={shots.setup[locale]} />
            </div>
          </div>
        </section>
        <section id="power-tools" className="wrap block-section split faq">
          <div id="pro-features">
            <h2>{t.tools}</h2>
            <aside>
              <h3>{t.latest}</h3>
              <p>{t.now}</p>
              <Link className="more" href="/features/spielabend">
                {t.gameNight} <Icon name="arrow" />
              </Link>
            </aside>
            <aside>
              <h3>{t.knockout}</h3>
              <p>{t.knockoutInfo}</p>
            </aside>
          </div>
          <div>
            {t.questions.map(([q, a], i) => (
              <details key={i}>
                <summary>
                  {q}
                  <Icon name="down" />
                </summary>
                <p>{a}</p>
                {i === 2 && (
                  <Link className="more" href="/features/icm-rechner">
                    {de ? "ICM-Rechner" : "ICM calculator"} <Icon name="arrow" />
                  </Link>
                )}
                {i === 0 && (
                  <Link className="more" href="/blog/multi-table-turnier">
                    {t.read} <Icon name="arrow" />
                  </Link>
                )}
              </details>
            ))}
          </div>
        </section>
        <section className="band">
          <div className="wrap guides">
            <h2>{t.tips}</h2>
            {guides.map((slug, i) => (
              <Link href={"/blog/" + slug} key={slug}>
                <Icon name={guidesIcons[i]} />
                {t.guides[i]} <Icon name="arrow" />
              </Link>
            ))}
          </div>
        </section>
        <section id="support" className="wrap block-section split support">
          <div>
            <h2>{s.title}</h2>
            <p>{s.subtitle}</p>
            <Link href="/unterstuetzen" className="more">
              {s.navLabel} <Icon name="heart" size={17} />
            </Link>
          </div>
          <div>
            <SupportOptions t={s} />
            <small>{s.disclaimer}</small>
          </div>
        </section>
      </main>
    </>
  );
}

const guidesIcons: SymbolName[] = ["book", "levels", "trophy"];
