import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import { Icon, Launch } from "./Brand";
import TimerDemo from "./TimerDemo";

export default function HeroSection({ locale }: { locale: Locale }) {
  const de = locale === "de";
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="wrap">
          <div className="hero-copy">
            <div className="free">
              <i className="dot" />
              {de ? "Kostenlos & ohne Anmeldung" : "Free with no sign-up"}
            </div>
            <h1>
              {de ? "Dein Pokerturnier." : "Your tournament."}
              <br />
              <em>{de ? "Deine Regeln." : "Your rules."}</em>
            </h1>
            <p>
              {de
                ? "Plane dein Homegame mit dem Poker-Timer. Spielt um Punkte, zeigt die Uhr auf dem TV und vergleicht eure Ergebnisse nach jeder Runde."
                : "Plan your home game with the poker timer. Play for points, put the clock on TV and compare scores after every round."}
            </p>
            <div className="actions">
              <Launch locale={locale} />
              <a className="action secondary" href="#einblicke">
                {de ? "App entdecken" : "Explore the app"}
                <Icon name="down" />
              </a>
            </div>
          </div>
        </div>
        <div className="scene">
          <Image src="/table-night.webp" width={1961} height={802} preload unoptimized alt="" />
          <TimerDemo locale={locale} />
        </div>
      </div>
    </section>
  );
}
