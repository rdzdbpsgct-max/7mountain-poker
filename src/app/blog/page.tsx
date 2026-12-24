import { subpageMeta } from "@/lib/metadata";
import BlogContent from "./content";

export const metadata = subpageMeta({
  title: "Poker Blog | Tipps, Guides & Turnier-Ratgeber | 7Mountain Poker",
  description:
    "Plane Pokerabende mit Freunden. Sieben Anleitungen zu Turnieren, Blinds, Chipkoffer, Ligen, Wertung und Spielen ohne Geld.",
  path: "/blog",
  eyebrow: "Blog",
});

export default function BlogPage() {
  return <BlogContent />;
}
