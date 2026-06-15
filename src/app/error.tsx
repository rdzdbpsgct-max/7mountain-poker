"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Surface the error in the console for debugging in production
    console.error(error);
  }, [error]);

  return (
    <main className="bg-noise relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-6 py-24 text-center text-foreground poker-bg">
      <span aria-hidden="true" className="absolute left-[14%] top-[24%] text-7xl text-red-accent/5 select-none suit-float">♥</span>
      <span aria-hidden="true" className="absolute right-[12%] bottom-[22%] text-6xl text-red-accent/5 select-none suit-float" style={{ animationDelay: "2s" }}>♦</span>

      <div className="relative z-10 max-w-lg">
        <p className="font-mono text-6xl sm:text-7xl font-black text-red-accent/80">Oops</p>
        <h1 className="mt-4 text-2xl sm:text-3xl font-black text-foreground">
          Da ist etwas schiefgelaufen
        </h1>
        <p className="mt-2 text-muted">
          Ein unerwarteter Fehler ist aufgetreten. Versuch es bitte erneut.
        </p>
        <p className="mt-1 text-sm text-muted/70">
          Something went wrong. Please try again.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="btn-shine inline-flex items-center gap-2 rounded-full bg-emerald px-6 py-3 font-bold text-background transition-all duration-300 hover:bg-emerald-bright glow-emerald"
          >
            <span aria-hidden="true">↻</span> Erneut versuchen
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-border-strong px-6 py-3 font-semibold text-muted transition-all hover:border-emerald/50 hover:text-foreground hover:bg-surface/50"
          >
            Zur Startseite
          </Link>
        </div>
      </div>
    </main>
  );
}
