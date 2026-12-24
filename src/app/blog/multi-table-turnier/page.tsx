import { subpageMeta } from "@/lib/metadata";
import MultiTableTurnierContent from "./content";

export const metadata = subpageMeta({
  title: "Multi-Table Poker Turnier organisieren | Tischverteilung, Balancing & Final Table | 7Mountain Poker",
  description:
    "Verteile bis zu 96 Personen auf Tische, plane den Final Table oder spiele ein Shootout mit einem Finale der Tischsieger.",
  path: "/blog/multi-table-turnier",
  eyebrow: "Blog",
});

export default function MultiTableTurnierPage() {
  return <MultiTableTurnierContent />;
}
