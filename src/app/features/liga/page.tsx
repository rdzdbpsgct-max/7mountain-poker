import { subpageMeta } from "@/lib/metadata";
import Content from "./content";

export const metadata = subpageMeta({
  title: "Poker Liga verwalten | Kostenlose Ligaverwaltung | 7Mountain Poker",
  description:
    "Verwalte deine Poker-Liga mit Punktesystem, Spieltagen, Finanzen und Tiebreaker. ELO-Rating, Head-to-Head-Matrix, QR-Sharing. Kostenlos.",
  path: "/features/liga",
  eyebrow: "Feature",
});

export default function LigaPage() {
  return <Content />;
}
