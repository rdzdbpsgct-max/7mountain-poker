import { subpageMeta } from "@/lib/metadata";
import FeaturePage from "@/components/FeaturePage";

export const metadata = subpageMeta({
  title: "Poker Liga verwalten | Kostenlose Ligaverwaltung | 7Mountain Poker",
  description:
    "Verwalte deine Poker-Liga mit Punktesystem, Spieltagen, Finanzen und Tiebreaker. Saisonvergleich, direkte Duelle und PDF-Export. Kostenlos.",
  path: "/features/liga",
  eyebrow: "Feature",
});

export default function LigaPage() {
  return <FeaturePage slug="liga" />;
}
