import { subpageMeta } from "@/lib/metadata";
import FeaturePage from "@/components/FeaturePage";

export const metadata = subpageMeta({
  title: "ICM Rechner für Poker Turniere | 7Mountain Poker",
  description:
    "Vergleiche ICM, Chip Chop und gleiche Aufteilung am Final Table. Erfahre, wie sich die Platzwertung ohne Geld davon unterscheidet.",
  path: "/features/icm-rechner",
  eyebrow: "Feature",
});

export default function IcmRechnerPage() {
  return <FeaturePage slug="icm-rechner" />;
}
