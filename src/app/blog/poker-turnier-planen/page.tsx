import { subpageMeta } from "@/lib/metadata";
import Content from "./content";

export const metadata = subpageMeta({
  title: "Poker Turnier planen: Der komplette Guide für 2026 | 7Mountain Poker",
  description:
    "Von der Spieleranzahl über die Blindstruktur bis zur Platzierung. Der umfassende Guide für die perfekte Organisation deines Poker-Turniers zu Hause.",
  path: "/blog/poker-turnier-planen",
  eyebrow: "Blog",
});

export default function PokerTurnierPlanenPage() {
  return <Content />;
}
