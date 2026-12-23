import Link from "next/link";
import type { Locale } from "@/lib/i18n";

export const appUrl = "https://7mountainpoker.vercel.app/";

export function Brand() {
  return (
    <Link href="/" className="brand">
      <svg viewBox="0 0 48 44" aria-hidden="true">
        <path
          fill="currentColor"
          d="M24 1C19 9 2 17 2 27a10 10 0 0 0 18 6c0 3-2 7-5 9h18c-3-2-5-6-5-9a10 10 0 0 0 18-6C46 17 29 9 24 1Z"
        />
        <path fill="#080e18" d="m6 29 10-13 3 4 6-10 15 19-9-6-6-7-8 13 1-5-2-3Z" />
      </svg>
      <span>
        7Mountain <b>Poker</b>
      </span>
    </Link>
  );
}

const paths = {
  clock:
    "M9 2h6M12 2v3M19 5l1 1-2 2M12 9v5l3 1M20.5 13.5A8.5 8.5 0 1 1 3.5 13.5a8.5 8.5 0 0 1 17 0Z",
  tv: "M4 3h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V5q0-2 2-2ZM12 17v4M7 21h10",
  phone: "M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2ZM11 18.5h2M10 5h4",
  trophy:
    "M7 3h10v6a5 5 0 1 1-10 0ZM7 5H3v2a5 5 0 0 0 5 5m9-7h4v2a5 5 0 0 1-5 5m-4 2v4m-5 3h10l-2-3H9Z",
  users:
    "M15 20v-1a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v1M12 7.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0ZM16 4a3.5 3.5 0 0 1 0 7m2 3a5 5 0 0 1 4 5v1",
  arrow: "M4 12h16m-7-7 7 7-7 7",
  open: "M6 18 18 6M6 6h12v12",
  down: "m6 9 6 6 6-6",
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "m5 5 14 14m0-14L5 19",
  zoom: "M16 16l5 5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM7 10.5h7m-3.5-3.5v7",
  levels: "M3 20h18M5 16v-3m6 3V9m6 7V4",
  blinds: "M2 6h4m4 0h12M6 4h4v4H6zM2 17h12m4 0h4m-8-2h4v4h-4z",
  heart: "M12 21 3 12a5.6 5.6 0 0 1 8-8l1 1 1-1a5.6 5.6 0 0 1 8 8Z",
  book: "M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14",
};

export type SymbolName = keyof typeof paths;
export function Icon({ name, size = 20 }: { name: SymbolName; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}

export function Launch({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const label = compact
    ? locale === "de"
      ? "App öffnen"
      : "Open app"
    : locale === "de"
      ? "Turnier starten"
      : "Start tournament";
  return (
    <a
      className={compact ? "action compact" : "action"}
      href={appUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      {!compact && (
        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20" fill="currentColor">
          <path d="M4 3Q4 1 6 2L18 9Q20 10 18 11L6 18Q4 19 4 17Z" />
        </svg>
      )}
      {label}
      {compact && <Icon name="open" size={18} />}
    </a>
  );
}
