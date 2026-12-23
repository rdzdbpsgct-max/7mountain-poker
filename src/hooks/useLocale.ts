"use client";

import { useEffect, useSyncExternalStore } from "react";
import type { Locale } from "@/lib/i18n";
export type { Locale };

const key = "7mp-locale";
const event = "7mp-language";
let fallback: Locale | undefined;

function readLocale(): Locale {
  if (fallback) return fallback;
  try {
    return localStorage.getItem(key) === "en" ? "en" : "de";
  } catch {
    return "de";
  }
}

function subscribe(update: () => void) {
  window.addEventListener(event, update);
  window.addEventListener("storage", update);
  return () => {
    window.removeEventListener(event, update);
    window.removeEventListener("storage", update);
  };
}

function setLocale(locale: Locale) {
  try {
    localStorage.setItem(key, locale);
    fallback = undefined;
  } catch {
    fallback = locale;
  }
  window.dispatchEvent(new Event(event));
}

export function useLocale() {
  const locale = useSyncExternalStore(subscribe, readLocale, (): Locale => "de");
  useEffect(() => {
    document.documentElement.lang = locale;
    return () => {
      document.documentElement.lang = "de";
    };
  }, [locale]);
  return { locale, setLocale };
}
