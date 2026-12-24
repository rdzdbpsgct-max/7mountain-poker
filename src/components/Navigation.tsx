"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLocale } from "@/hooks/useLocale";
import { Brand, Icon, Launch } from "./Brand";
import LocaleSwitch from "./LocaleSwitch";

export default function Navigation() {
  const { locale, setLocale } = useLocale();
  const de = locale === "de";
  const [open, toggle] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    function closeOutside(e: Event) {
      if (e.target instanceof Node && !header.current?.contains(e.target)) toggle(false);
    }
    const desktop = window.matchMedia("(min-width:1031px)");
    const reset = () => toggle(false);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    desktop.addEventListener("change", reset);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      desktop.removeEventListener("change", reset);
    };
  }, [open]);
  const links = [
    ["/#features", de ? "Funktionen" : "Features"],
    ["/features/spielabend", de ? "Spielabend" : "Game night"],
    ["/#quick-start", de ? "Schnellstart" : "Quick start"],
    ["/blog", "Blog"],
    ["/unterstuetzen", de ? "Unterstützen" : "Support"],
  ];
  return (
    <header
      className="masthead"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          toggle(false);
          trigger.current?.focus();
        }
      }}
      ref={header}
      onClick={(e) => {
        if (e.target instanceof Element && e.target.closest("a")) toggle(false);
      }}
    >
      <div className="wrap mast">
        <Brand />
        <button
          type="button"
          ref={trigger}
          className="hamburger"
          aria-expanded={open}
          aria-controls="navigation"
          aria-label={de ? "Menü" : "Menu"}
          onClick={() => toggle(!open)}
        >
          <Icon name={open ? "close" : "menu"} size={24} />
        </button>
        <nav
          id="navigation"
          data-open={open}
          aria-label={de ? "Hauptnavigation" : "Main navigation"}
        >
          {links.map(([href, label]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
          <LocaleSwitch locale={locale} setLocale={setLocale} />
        </nav>
        <Launch compact locale={locale} />
      </div>
    </header>
  );
}
