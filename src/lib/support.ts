/**
 * Zentrale Konfiguration für Spenden-/Unterstützungs-Links.
 *
 * → Zum Aktivieren von PayPal: PAYPAL_URL unten durch deinen echten Link ersetzen
 *   (z. B. "https://www.paypal.com/paypalme/deinname"). Solange hier der Platzhalter
 *   steht, wird die PayPal-Karte automatisch ausgeblendet — es entstehen keine toten Links.
 */

const PAYPAL_PLACEHOLDER = "PAYPAL_LINK_HERE";

export const SUPPORT_LINKS = {
  buyMeACoffee: "https://buymeacoffee.com/7mountain",
  paypal: "https://www.paypal.com/pool/9q4aibU9yJ?sr=wccr",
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

const isLive = (url: string) =>
  Boolean(url) && url !== PAYPAL_PLACEHOLDER && !url.includes("_HERE");

/** Nur Anbieter mit echtem (nicht-Platzhalter) Link werden angezeigt. */
export const supportProviders: SupportProvider[] = ALL_PROVIDERS.filter((p) =>
  isLive(p.url),
);
