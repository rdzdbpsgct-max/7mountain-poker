import { subpageMeta } from "@/lib/metadata";
import FeaturePage from "@/components/FeaturePage";

export const metadata = subpageMeta({
  title: "Pokerabend ohne Geld planen und spielen | 7Mountain Poker",
  description:
    "Vom ersten Gast bis zum letzten Punkt. Plane deinen Pokerabend mit Warteliste, Chipkoffer, Heads-up-Baum, Turnieruhr und gemeinsamer Wertung.",
  path: "/features/spielabend",
  eyebrow: "Feature",
});

export default function GameNightPage() {
  return <FeaturePage slug="spielabend" />;
}
