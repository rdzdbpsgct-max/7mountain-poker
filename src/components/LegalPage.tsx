"use client";

import Link from "next/link";
import { useLocale, type Locale } from "@/hooks/useLocale";
import Navigation from "./Navigation";

type Props = {
  title: Record<Locale, string>;
  children: React.ReactNode;
  translation: React.ReactNode;
};

export default function LegalPage({ title, children, translation }: Props) {
  const { locale, setLocale } = useLocale();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main lang={locale} className="mx-auto max-w-3xl px-4 py-12 [overflow-wrap:anywhere] hyphens-auto">
        <h1 className="text-3xl sm:text-4xl font-black text-foreground mb-2">{title[locale]}</h1>
        {locale === "en" && (
          <aside className="my-5 border-l-2 border-emerald pl-4 text-foreground/90">
            <p>This English translation is provided for information only.</p>
            <button type="button" className="min-h-11 text-emerald hover:underline" onClick={() => setLocale("de")}>
              Read the German original
            </button>
          </aside>
        )}
        {locale === "de" ? children : translation}
        <div className="mt-16 pt-8 border-t border-border/50 text-center">
          <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-emerald hover:underline font-semibold">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 4l-4 4 4 4" /></svg>
            {locale === "de" ? "Zurück zur Startseite" : "Back to home"}
          </Link>
        </div>
      </main>
    </div>
  );
}
