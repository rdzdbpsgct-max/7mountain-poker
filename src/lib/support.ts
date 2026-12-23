/** Freiwillige Unterstützung über externe Anbieter. */
export const SUPPORT_LINKS = {
  buyMeACoffee: "https://buymeacoffee.com/7mountain",
  paypal: "", // Pool beendet. Erst wieder mit geprüftem Link aktivieren.
} as const;

export type SupportProviderId = "buyMeACoffee" | "paypal";

export type SupportProvider = {
  id: SupportProviderId;
  url: string;
  /** Markenfarbe für Icon/Tint */
  accent: string;
  /** Hintergrund-Tint der Icon-Kachel */
  tint: string;
};

const ALL_PROVIDERS: SupportProvider[] = [
  {
    id: "buyMeACoffee",
    url: SUPPORT_LINKS.buyMeACoffee,
    accent: "#FFDD00",
    tint: "rgba(255, 221, 0, 0.12)",
  },
  {
    id: "paypal",
    url: SUPPORT_LINKS.paypal,
    accent: "#0070BA",
    tint: "rgba(0, 112, 186, 0.16)",
  },
];

export const supportProviders = ALL_PROVIDERS.filter(({ url }) => url.length > 0);
