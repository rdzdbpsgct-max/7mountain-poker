import { subpageMeta } from "@/lib/metadata";
import Content from "./content";

export const metadata = subpageMeta({
  title: "TV-Modus für Poker Turniere | 7Mountain Poker",
  description:
    "Zeige Blindstruktur, Timer und Spielerstände auf TV oder Beamer. 4 Layouts, 8 rotierende Screens, Cross-Device-Display. Kostenlos.",
  path: "/features/tv-modus",
  eyebrow: "Feature",
});

export default function TVModusPage() {
  return <Content />;
}
