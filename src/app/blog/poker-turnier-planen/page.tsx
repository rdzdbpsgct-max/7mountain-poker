import { subpageMeta } from "@/lib/metadata";
import Content from "./content";

export const metadata = subpageMeta({
  title: "Poker Turnier planen: Der komplette Guide für 2026 | 7Mountain Poker",
  description:
    "Plane deinen Pokerabend mit Einladungen, Zusagen und Warteliste. Lege vorab Blinds, Pausen und die passende Wertung fest.",
  path: "/blog/poker-turnier-planen",
  eyebrow: "Blog",
});

export default function PokerTurnierPlanenPage() {
  return <Content />;
}
