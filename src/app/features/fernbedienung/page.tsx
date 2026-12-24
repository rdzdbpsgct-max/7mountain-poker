import { subpageMeta } from "@/lib/metadata";
import FeaturePage from "@/components/FeaturePage";

export const metadata = subpageMeta({
  title: "Poker Timer per Handy steuern | Smartphone-Fernbedienung | 7Mountain Poker",
  description:
    "Kopple dein Handy, teile die Uhr mit bis zu acht Zuschauern oder vergib im Spielabend jedem von bis zu 16 Geräten eine eigene Rolle.",
  path: "/features/fernbedienung",
  eyebrow: "Feature",
});

export default function FernbedienungPage() {
  return <FeaturePage slug="fernbedienung" />;
}
