import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "7Mountain Poker — Turnier Timer",
    short_name: "7Mountain Poker",
    description:
      "Kostenloser Poker Turnier Timer mit Spielabend ohne Geld, TV-Modus, Fernbedienung, Ligen und Chipkoffer. Ohne Anmeldung.",
    start_url: "/",
    display: "standalone",
    background_color: "#080e18",
    theme_color: "#080e18",
    lang: "de",
    categories: ["games", "utilities", "sports"],
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-512-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
