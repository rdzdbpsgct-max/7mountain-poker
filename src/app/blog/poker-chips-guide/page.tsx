import { subpageMeta } from "@/lib/metadata";
import PokerChipsGuideContent from "./content";

export const metadata = subpageMeta({
  title: "Poker Chips Guide: Werte, Farben & Color-Up | 7Mountain Poker",
  description:
    "Prüfe deinen Chipkoffer, verteile gleiche Startstacks und plane Reserven. Drei Beispiele zeigen die Stückelung fürs Homegame.",
  path: "/blog/poker-chips-guide",
  eyebrow: "Blog",
});

export default function PokerChipsGuidePage() {
  return <PokerChipsGuideContent />;
}
