"use client";

import Link from "next/link";
import type { Locale } from "@/hooks/useLocale";
import Navigation from "./Navigation";

type Props = {
  locale: Locale;
  backHref?: string;
  backLabel?: Record<Locale, string>;
};

export default function SubpageHeader({
  locale,
  backHref = "/#features",
  backLabel = { de: "← Alle Funktionen", en: "← All features" },
}: Props) {
  return (
    <>
      <Navigation />
      <div className="mx-auto w-full max-w-4xl px-4 pt-6">
        <Link
          href={backHref}
          className="inline-flex items-center min-h-11 text-muted hover:text-emerald"
        >
          {backLabel[locale]}
        </Link>
      </div>
    </>
  );
}
