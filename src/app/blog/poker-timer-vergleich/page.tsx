import { subpageMeta } from "@/lib/metadata";
import Content from "./content";

export const metadata = subpageMeta({
  title: "Poker-Timer im Vergleich für Browser, Android und iPhone | 7Mountain Poker",
  description:
    "Vergleiche Einrichtung, TV-Anzeige und Auswertung bei 7Mountain Poker, Blinds Are Up! und Poker Timer Pro.",
  path: "/blog/poker-timer-vergleich",
  eyebrow: "Blog",
});

export default function PokerTimerVergleichPage() {
  return <Content />;
}
