import { subpageMeta } from "@/lib/metadata";
import MultiTableTurnierContent from "./content";

export const metadata = subpageMeta({
  title: "Multi-Table Poker Turnier organisieren | Tischverteilung, Balancing & Final Table | 7Mountain Poker",
  description:
    "So organisierst du ein Poker-Turnier mit mehreren Tischen: Tischverteilung, Balancing, Tischauflösung, Final Table und Spielerwechsel — der komplette Guide.",
  path: "/blog/multi-table-turnier",
  eyebrow: "Blog",
});

export default function MultiTableTurnierPage() {
  return <MultiTableTurnierContent />;
}
