import { subpageMeta } from "@/lib/metadata";
import FeaturePage from "@/components/FeaturePage";

export const metadata = subpageMeta({
  title: "Poker Timer per Handy steuern | Smartphone-Fernbedienung | 7Mountain Poker",
  description:
    "Kopple dein Smartphone per QR-Code und Kurzcode. Steuere die Uhr, erfasse Rebuys oder teile den Zuschauerlink mit bis zu acht Geräten.",
  path: "/features/fernbedienung",
  eyebrow: "Feature",
});

export default function FernbedienungPage() {
  return <FeaturePage slug="fernbedienung" />;
}
