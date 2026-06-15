import { supportProviders, type SupportProviderId } from "@/lib/support";
import type { Translations } from "./LanguageContext";

const brandIcons: Record<SupportProviderId, React.ReactNode> = {
  // Coffee cup (Buy Me a Coffee vibe)
  buyMeACoffee: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 9h11v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9Z" />
      <path d="M16 10h2.5a2.5 2.5 0 0 1 0 5H16" />
      <path d="M8 2.5c-.6.8-.6 1.7 0 2.5M11.5 2.5c-.6.8-.6 1.7 0 2.5" />
    </svg>
  ),
  // PayPal mark (stylized double-P)
  paypal: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M8.2 3.5h6.1c2.7 0 4.6 1.4 4.2 4.2-.4 2.9-2.5 4.3-5.3 4.3h-2.1c-.4 0-.7.3-.8.7l-.8 4.9c-.05.3-.3.5-.6.5H6.2c-.3 0-.5-.3-.45-.6L7.6 4.1c.05-.35.3-.6.6-.6Z" opacity="0.55" />
      <path d="M10.1 6.5h6.1c.6 0 1.15.08 1.6.24.5-2.4-1.3-3.74-3.9-3.74H7.8c-.4 0-.75.3-.8.7L4.7 18.9c-.05.35.2.65.55.65h3c.36 0 .67-.26.73-.62l.78-4.86c.06-.4.4-.69.8-.69h1.95c2.8 0 4.9-1.4 5.3-4.3.05-.3.07-.58.07-.83-.45-.3-1.07-.45-1.8-.45h-4.9c-.3 0-.55.25-.6.55l-.45 2.8" />
    </svg>
  ),
};

export default function SupportOptions({ t }: { t: Translations["support"] }) {
  if (supportProviders.length === 0) return null;

  // One provider → single centered card; two+ → responsive grid.
  const layout =
    supportProviders.length === 1
      ? "mx-auto max-w-sm grid gap-4"
      : "grid gap-4 sm:grid-cols-2";

  return (
    <div className={layout}>
      {supportProviders.map((p) => {
        const option = t.options[p.id];
        return (
          <a
            key={p.id}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="card-sheen group flex items-start gap-4 rounded-2xl border border-border/60 bg-surface/50 p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface-hover/60 hover:shadow-lg hover:shadow-black/20"
          >
            <span
              aria-hidden="true"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
              style={{ backgroundColor: p.tint, color: p.accent }}
            >
              {brandIcons[p.id]}
            </span>
            <span className="min-w-0">
              <span className="flex items-center gap-1.5 font-bold text-foreground">
                {option.name}
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                  className="text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                >
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </span>
              <span className="mt-1 block text-sm leading-relaxed text-muted">
                {option.desc}
              </span>
            </span>
          </a>
        );
      })}
    </div>
  );
}
