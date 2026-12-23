"use client";

import Link from "next/link";
import { useLocale } from "@/hooks/useLocale";
import { getTranslations } from "@/lib/i18n";
import { Brand, Launch } from "./Brand";

export default function Footer() {
  const { locale } = useLocale();
  const t = getTranslations(locale);
  return (
    <footer>
      <div className="wrap">
        <Brand />
        <Link href="/blog">Blog</Link>
        <Link href="/unterstuetzen">{t.support.navLabel}</Link>
        <Link href="/impressum">{t.legal}</Link>
        <Link href="/datenschutz">{t.privacy}</Link>
        <Launch compact locale={locale} />
      </div>
    </footer>
  );
}
