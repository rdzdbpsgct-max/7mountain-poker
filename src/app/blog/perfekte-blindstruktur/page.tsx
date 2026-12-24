import { subpageMeta } from "@/lib/metadata";
import Content from "./content";

export const metadata = subpageMeta({
  title: "Die perfekte Blindstruktur für Home Games | 7Mountain Poker",
  description:
    "Wie du Blindstufen, Pausen und Zielzeit auf die Größe deiner Runde und deine Chips abstimmst.",
  path: "/blog/perfekte-blindstruktur",
  eyebrow: "Blog",
});

export default function PerfekteBlindstrukturPage() {
  return <Content />;
}
