import { subpageMeta } from "@/lib/metadata";
import FeaturePage from "@/components/FeaturePage";

export const metadata = subpageMeta({
  title: "Poker Blindstruktur Generator | 7Mountain Poker",
  description:
    "Plane Blinds und Pausen mit drei Geschwindigkeiten oder einer Zieldauer von 60 bis 480 Minuten. Passe kommende Blinds und Antes im Spiel an.",
  path: "/features/blindstruktur",
  eyebrow: "Feature",
});

export default function BlindstrukturPage() {
  return <FeaturePage slug="blindstruktur" />;
}
