import { subpageMeta } from "@/lib/metadata";
import PokerLigaOrganisierenContent from "./content";

export const metadata = subpageMeta({
  title: "Poker Liga organisieren: Punktesystem, Spieltage & Ranking | 7Mountain Poker",
  description:
    "Lege Punktesystem, Saison und Tiebreaker fest und übernimm abgeschlossene Runden aus einem Spielabend in die Liga.",
  path: "/blog/poker-liga-organisieren",
  eyebrow: "Blog",
});

export default function PokerLigaOrganisierenPage() {
  return <PokerLigaOrganisierenContent />;
}
