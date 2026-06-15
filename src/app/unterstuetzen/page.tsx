import { subpageMeta } from "@/lib/metadata";
import Content from "./content";

export const metadata = subpageMeta({
  title: "Unterstützen | 7Mountain Poker",
  description:
    "7Mountain Poker ist kostenlos, werbefrei und ohne Anmeldung. Unterstütze die Entwicklung freiwillig über Buy Me a Coffee oder PayPal — ohne Gegenleistung.",
  path: "/unterstuetzen",
  eyebrow: "Support",
});

export default function UnterstuetzenPage() {
  return <Content />;
}
