"use client";

import Link from "next/link";
import { useLocale } from "@/hooks/useLocale";
import LocaleSwitch from "./LocaleSwitch";

export default function StatusPage({ retry }: { retry?: () => void }) {
  const language = useLocale();
  const de = language.locale === "de";
  const home = de ? "Zur Startseite" : "Back to home";
  const secondary = "action secondary";
  const title = retry
    ? de ? "Da ist etwas schiefgelaufen" : "Something went wrong"
    : de ? "Diese Karte liegt nicht im Deck" : "This card is missing from the deck";
  const message = retry
    ? de ? "Ein unerwarteter Fehler ist aufgetreten. Versuch es bitte erneut." : "An unexpected error occurred. Please try again."
    : de ? "Die gesuchte Seite gibt es nicht mehr oder die Adresse stimmt nicht." : "The page may have moved. Check the address and try again.";

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-background px-6 py-24 text-center text-foreground">
      <div className="absolute top-5 right-5">
        <LocaleSwitch {...language} />
      </div>
      <div className="max-w-lg">
        <p className="font-mono text-6xl sm:text-7xl font-black text-emerald">
          {retry ? (de ? "Hoppla" : "Oops") : "404"}
        </p>
        <h1 className="mt-4 text-2xl sm:text-3xl font-black">{title}</h1>
        <p className="mt-2 text-muted">{message}</p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          {retry ? (
            <>
              <button type="button" className="action" onClick={() => retry()}>
                {de ? "Erneut versuchen" : "Try again"}
              </button>
              <Link href="/" className={secondary}>{home}</Link>
            </>
          ) : (
            <>
              <Link href="/" className="action">{home}</Link>
              <Link href="/blog" className={secondary}>{de ? "Zum Blog" : "Read the blog"}</Link>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
