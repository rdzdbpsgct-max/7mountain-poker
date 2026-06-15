import Link from "next/link";
import type { Translations } from "./LanguageContext";
import AnimatedSection from "./AnimatedSection";
import SupportOptions from "./SupportOptions";

export default function SupportSection({ t }: { t: Translations }) {
  const s = t.support;

  return (
    <section id="support" className="py-24 sm:py-32 relative">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="bg-noise card-sheen relative overflow-hidden rounded-3xl border border-gold/25 bg-gradient-to-br from-gold/10 via-surface/50 to-emerald/5 p-8 sm:p-12 text-center">
            <div aria-hidden="true" className="absolute -top-10 -right-10 h-48 w-48 rounded-full bg-gold/10 blur-3xl" />
            <div aria-hidden="true" className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-emerald/10 blur-3xl" />
            <span aria-hidden="true" className="absolute right-8 top-8 text-4xl opacity-20 suit-float select-none">☕</span>

            <div className="relative z-10">
              <span className="font-mono text-xs uppercase tracking-widest text-gold-bright">
                {s.label}
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-black text-foreground">
                {s.title}
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted leading-relaxed">
                {s.subtitle}
              </p>

              <div className="mx-auto mt-8 max-w-xl">
                <SupportOptions t={s} />
              </div>

              <p className="mt-6 text-xs text-muted/70">{s.disclaimer}</p>

              <Link
                href="/unterstuetzen"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-bright hover:text-gold transition-colors"
              >
                {s.navLabel}
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
