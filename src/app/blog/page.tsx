import { subpageMeta } from "@/lib/metadata";
import BlogContent from "./content";

export const metadata = subpageMeta({
  title: "Poker Blog | Tipps, Guides & Turnier-Ratgeber | 7Mountain Poker",
  description:
    "Alles rund um Poker-Turniere: Blindstrukturen, Timer-Apps, Liga-Organisation und Turnier-Planung. Tipps und Guides für Home Games.",
  path: "/blog",
  eyebrow: "Blog",
});

export default function BlogPage() {
  return <BlogContent />;
}
