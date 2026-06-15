import { subpageMeta } from "@/lib/metadata";
import PokerLigaOrganisierenContent from "./content";

export const metadata = subpageMeta({
  title: "Poker Liga organisieren: Punktesystem, Spieltage & Ranking | 7Mountain Poker",
  description:
    "So organisierst du eine Poker-Liga für deine Home-Game-Gruppe. Punktesystem, Saisons, Tiebreaker, Ranking und digitale Verwaltung — der komplette Guide.",
  path: "/blog/poker-liga-organisieren",
  eyebrow: "Blog",
});

export default function PokerLigaOrganisierenPage() {
  return <PokerLigaOrganisierenContent />;
}
