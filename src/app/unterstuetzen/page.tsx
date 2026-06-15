import type { Metadata } from "next";
import Content from "./content";

export const metadata: Metadata = {
  title: "Unterstützen | 7Mountain Poker",
  description:
    "7Mountain Poker ist kostenlos, werbefrei und ohne Anmeldung. Unterstütze die Entwicklung freiwillig über Buy Me a Coffee oder PayPal — ohne Gegenleistung.",
  alternates: { canonical: "/unterstuetzen" },
};

export default function UnterstuetzenPage() {
  return <Content />;
}
