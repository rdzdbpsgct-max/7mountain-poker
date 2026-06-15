import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Seite nicht gefunden | 7Mountain Poker",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="bg-noise relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-6 py-24 text-center text-foreground poker-bg">
      <span aria-hidden="true" className="absolute left-[12%] top-[22%] text-7xl text-emerald/5 select-none suit-float">♠</span>
      <span aria-hidden="true" className="absolute right-[14%] bottom-[24%] text-6xl text-emerald/5 select-none suit-float" style={{ animationDelay: "2s" }}>♣</span>

      <div className="relative z-10 max-w-lg">
        <p className="font-mono text-7xl sm:text-8xl font-black text-gradient">404</p>
        <h1 className="mt-4 text-2xl sm:text-3xl font-black text-foreground">
          Diese Karte liegt nicht im Deck
        </h1>
        <p className="mt-2 text-muted">
          Die gesuchte Seite gibt&apos;s nicht (mehr). Vielleicht ein Tippfehler in der URL?
        </p>
        <p className="mt-1 text-sm text-muted/70">
          This page isn&apos;t in the deck — it may have moved or never existed.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="btn-shine inline-flex items-center gap-2 rounded-full bg-emerald px-6 py-3 font-bold text-background transition-all duration-300 hover:bg-emerald-bright glow-emerald"
          >
            <span aria-hidden="true">♠</span> Zur Startseite
          </Link>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-full border border-border-strong px-6 py-3 font-semibold text-muted transition-all hover:border-emerald/50 hover:text-foreground hover:bg-surface/50"
          >
            Zum Blog
          </Link>
        </div>
      </div>
    </main>
  );
}
