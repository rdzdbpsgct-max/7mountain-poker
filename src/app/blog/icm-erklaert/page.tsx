import { subpageMeta } from "@/lib/metadata";
import IcmErklaertContent from "./content";

export const metadata = subpageMeta({
  title: "ICM erklärt: Independent Chip Model für Poker Turniere | 7Mountain Poker",
  description:
    "Wie das Independent Chip Model den Wert von Chips bei einem Deal schätzt und warum eine Punkterunde andere Regeln braucht.",
  path: "/blog/icm-erklaert",
  eyebrow: "Blog",
});

export default function IcmErklaertPage() {
  return <IcmErklaertContent />;
}
