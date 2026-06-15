import { subpageMeta } from "@/lib/metadata";
import Content from "./content";

export const metadata = subpageMeta({
  title: "Die perfekte Blindstruktur für Home Games | 7Mountain Poker",
  description:
    "Schnell, Standard oder Deep Stack? Wie du die Blindstruktur an Spieleranzahl, Dauer und Chipstückelung anpasst. Mit Beispielen und Generator.",
  path: "/blog/perfekte-blindstruktur",
  eyebrow: "Blog",
});

export default function PerfekteBlindstrukturPage() {
  return <Content />;
}
