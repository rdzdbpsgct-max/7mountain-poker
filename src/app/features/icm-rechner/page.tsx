import { subpageMeta } from "@/lib/metadata";
import FeaturePage from "@/components/FeaturePage";

export const metadata = subpageMeta({
  title: "ICM Rechner für Poker Turniere | 7Mountain Poker",
  description:
    "Independent Chip Model (ICM) Equity-Berechnung für faire Deal-Verhandlungen. Malmuth-Harville Algorithmus, exakt bis 10 Spieler, Monte Carlo für größere Felder.",
  path: "/features/icm-rechner",
  eyebrow: "Feature",
});

export default function IcmRechnerPage() {
  return <FeaturePage slug="icm-rechner" />;
}
