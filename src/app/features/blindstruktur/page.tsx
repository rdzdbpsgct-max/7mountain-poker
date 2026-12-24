import { subpageMeta } from "@/lib/metadata";
import FeaturePage from "@/components/FeaturePage";

export const metadata = subpageMeta({
  title: "Poker Blindstruktur Generator | 7Mountain Poker",
  description:
    "Plane Blinds mit drei Tempi oder einer Zieldauer. Lege im Spielabend eine Zielzeit und eine feste Pause fest oder wähle das Zeitturnier.",
  path: "/features/blindstruktur",
  eyebrow: "Feature",
});

export default function BlindstrukturPage() {
  return <FeaturePage slug="blindstruktur" />;
}
