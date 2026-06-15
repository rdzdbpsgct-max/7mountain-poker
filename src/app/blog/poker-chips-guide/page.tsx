import { subpageMeta } from "@/lib/metadata";
import PokerChipsGuideContent from "./content";

export const metadata = subpageMeta({
  title: "Poker Chips Guide: Werte, Farben & Color-Up | 7Mountain Poker",
  description:
    "Alles über Poker Chips für Home Games: Standard-Farben und Werte, Chip-Verteilung pro Spieler, Color-Up-Timing und Tipps für den Chip-Kauf.",
  path: "/blog/poker-chips-guide",
  eyebrow: "Blog",
});

export default function PokerChipsGuidePage() {
  return <PokerChipsGuideContent />;
}
