"use client";

import Link from "next/link";
import { Fragment } from "react";
import { useLocale } from "@/hooks/useLocale";
import { features, shots, type Feature } from "@/lib/features";
import BreadcrumbJsonLd from "./BreadcrumbJsonLd";
import ImageLightbox from "./ImageLightbox";
import SubpageHeader from "./SubpageHeader";
import { Launch, Icon } from "./Brand";

export default function FeaturePage({ slug }: { slug: Feature }) {
  const { locale } = useLocale();
  const data = features[slug];
  const c = data[locale];
  const shot = data.shot;
  return (
    <>
      <SubpageHeader locale={locale} />
      <BreadcrumbJsonLd
        items={[
          { name: locale === "de" ? "Funktionen" : "Features", href: "/#features" },
          { name: c.title, href: "/features/" + slug },
        ]}
      />
      <main className="detail">
        <h1>{c.title}</h1>
        <p>{c.intro}</p>
        <div className={slug === "spielabend" ? "detail-columns night-guide" : shot ? "detail-columns" : "details"}>
          {shot && (
            <div className="detail-visual">
              <ImageLightbox shot={shot} locale={locale} alt={shots[shot][locale]} />
              {slug === "fernbedienung" && (
                <ImageLightbox shot="watch" locale={locale} alt={shots.watch[locale]} />
              )}
              {slug === "liga" && (
                <ImageLightbox shot="profile" locale={locale} alt={shots.profile[locale]} />
              )}
            </div>
          )}
          <div className="detail-steps">
            {c.sections.map(([title, text, illustration]) => (
              <Fragment key={title}>
                <section>
                  <h2>{title}</h2>
                  <p>{text}</p>
                </section>
                {illustration && (
                  <ImageLightbox shot={illustration} locale={locale} alt={shots[illustration][locale]} />
                )}
              </Fragment>
            ))}
            <div>
              {slug === "spielabend" ? (
                <a className="more" href={`https://github.com/rdzdbpsgct-max/7MountainPoker/blob/main/docs/${locale === "de" ? "handbuch.de.md" : "manual.en.md"}`}>
                  {locale === "de" ? "Vollständiges Handbuch" : "Full user guide"} <Icon name="arrow" />
                </a>
              ) : (
                <Link className="more" href="/features/spielabend">
                  {locale === "de" ? "Zum Spielabend ohne Geld" : "Play a game night without money"} <Icon name="arrow" />
                </Link>
              )}
            </div>
            <Link className="more" href={c.guide}>
              {c.guideTitle} <Icon name="arrow" />
            </Link>
          </div>
        </div>
        <Launch locale={locale} />
      </main>
    </>
  );
}
