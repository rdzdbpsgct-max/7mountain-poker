import { subpageMeta } from "@/lib/metadata";
import FeaturePage from "@/components/FeaturePage";

export const metadata = subpageMeta({
  title: "Poker Liga verwalten | Kostenlose Ligaverwaltung | 7Mountain Poker",
  description:
    "Verwalte deine Poker-Liga mit Spieltagen, Saisonvergleich, Profilen und PDF-Export. Übernimm Punkterunden aus dem Spielabend.",
  path: "/features/liga",
  eyebrow: "Feature",
});

export default function LigaPage() {
  return <FeaturePage slug="liga" />;
}
