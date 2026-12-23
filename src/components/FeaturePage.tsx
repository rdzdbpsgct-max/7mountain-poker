"use client";

import Link from "next/link";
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
        <div className={shot ? "detail-columns" : "details"}>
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
          <div>
            {c.sections.map(([title, text]) => (
              <section key={title}>
                <h2>{title}</h2>
                <p>{text}</p>
              </section>
            ))}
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
