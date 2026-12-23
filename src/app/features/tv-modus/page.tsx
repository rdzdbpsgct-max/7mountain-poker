import { subpageMeta } from "@/lib/metadata";
import FeaturePage from "@/components/FeaturePage";

export const metadata = subpageMeta({
  title: "TV-Modus für Poker Turniere | 7Mountain Poker",
  description:
    "Zeige Blindstruktur, Timer und Spielerstände auf TV oder Beamer. Vier Layouts, bis zu zehn Ansichten und lokale Anzeige im zweiten Fenster. Kostenlos.",
  path: "/features/tv-modus",
  eyebrow: "Feature",
});

export default function TVModusPage() {
  return <FeaturePage slug="tv-modus" />;
}
