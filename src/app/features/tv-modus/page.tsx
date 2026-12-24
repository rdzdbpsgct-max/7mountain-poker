import { subpageMeta } from "@/lib/metadata";
import FeaturePage from "@/components/FeaturePage";

export const metadata = subpageMeta({
  title: "TV-Modus für Poker Turniere | 7Mountain Poker",
  description:
    "Zeige Uhr und Blinds auf dem Fernseher. Wähle im Turnier aus vier Layouts oder begrüße die Gäste beim Spielabend mit Tischplan und Wertung.",
  path: "/features/tv-modus",
  eyebrow: "Feature",
});

export default function TVModusPage() {
  return <FeaturePage slug="tv-modus" />;
}
