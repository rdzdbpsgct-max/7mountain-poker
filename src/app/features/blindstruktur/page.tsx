import { subpageMeta } from "@/lib/metadata";
import FeaturePage from "@/components/FeaturePage";

export const metadata = subpageMeta({
  title: "Poker Blindstruktur Generator | 7Mountain Poker",
  description:
    "Generiere die perfekte Blindstruktur in 3 Geschwindigkeiten. Chip-aware Rundung, Ante-Berechnung, Endzeit-Planung. Kostenlos und ohne Anmeldung.",
  path: "/features/blindstruktur",
  eyebrow: "Feature",
});

export default function BlindstrukturPage() {
  return <FeaturePage slug="blindstruktur" />;
}
