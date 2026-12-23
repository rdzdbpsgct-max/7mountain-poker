"use client";

import { Icon } from "@/components/Brand";
import Link from "next/link";
import { useLocale } from "@/hooks/useLocale";
import { getTranslations } from "@/lib/i18n";
import SubpageHeader from "@/components/SubpageHeader";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import SupportOptions from "@/components/SupportOptions";

export default function UnterstuetzenContent() {
  const { locale } = useLocale();
  const s = getTranslations(locale).support;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SubpageHeader
        locale={locale}
        backHref="/"
        backLabel={{ de: "← Startseite", en: "← Home" }}
      />

      <BreadcrumbJsonLd items={[{ name: s.navLabel, href: "/unterstuetzen" }]} />

      <main className="mx-auto max-w-3xl px-4 pt-6 pb-16">
        <div className="text-center">
          <span aria-hidden="true" className="inline-block text-emerald">
            <Icon name="heart" size={40} />
          </span>
          <span className="mt-6 block font-mono text-xs uppercase tracking-widest text-gold-bright">
            {s.label}
          </span>
          <h1 className="mt-3 text-4xl sm:text-5xl font-black text-foreground">{s.title}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted leading-relaxed">{s.pageIntro}</p>
        </div>

        <div className="mt-12">
          <SupportOptions t={s} />
        </div>

        <p className="mt-6 text-center text-sm text-muted">{s.disclaimer}</p>
        <p className="mt-3 text-center text-sm font-semibold text-gold-bright">
          {s.thanks}{" "}
          <span aria-hidden="true" className="text-muted/50">
            ♠ ♥ ♦ ♣
          </span>
        </p>

        <div className="mt-16 pt-8 border-t border-border/50 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-emerald hover:underline font-semibold"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M10 4l-4 4 4 4" />
            </svg>
            {s.backHome}
          </Link>
        </div>
      </main>
    </div>
  );
}
