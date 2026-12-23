import type { Locale } from "@/lib/i18n";

export default function LocaleSwitch({
  locale,
  setLocale,
}: {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}) {
  return (
    <div className="languages" role="group" aria-label="Sprache / Language">
      {(["de", "en"] as const).map((lang) => (
        <button
          key={lang}
          type="button"
          lang={lang}
          aria-label={lang === "de" ? "Deutsch" : "English"}
          aria-pressed={lang === locale}
          onClick={() => setLocale(lang)}
        >
          {lang.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
