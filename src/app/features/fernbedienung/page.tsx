import { subpageMeta } from "@/lib/metadata";
import Content from "./content";

export const metadata = subpageMeta({
  title: "Poker Timer per Handy steuern | Smartphone-Fernbedienung | 7Mountain Poker",
  description:
    "Steuere dein Poker-Turnier vom Smartphone. QR-Code scannen, verbinden, Timer steuern. Spieler eliminieren, Rebuys vergeben — alles per Handy.",
  path: "/features/fernbedienung",
  eyebrow: "Feature",
});

export default function FernbedienungPage() {
  return <Content />;
}
