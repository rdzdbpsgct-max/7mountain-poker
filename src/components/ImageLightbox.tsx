"use client";

import Image from "next/image";
import { useRef } from "react";
import { Icon } from "./Brand";
import type { Locale } from "@/lib/i18n";

const sizes = {
  night: [1200, 745],
  bracket: [630, 472],
  kit: [848, 1350],
  tv: [1300, 660],
  remote: [390, 700],
  charts: [1024, 710],
  profile: [536, 680],
  watch: [810, 490],
  blinds: [664, 606],
  setup: [848, 280],
  timer: [656, 585],
};
export type Shot = keyof typeof sizes;

export default function ImageLightbox({
  shot,
  locale,
  alt,
}: {
  shot: Shot;
  locale: Locale;
  alt: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [width, height] = shot === "kit" && locale === "en" ? [848, 1330] : sizes[shot];
  const src = "/screenshots/" + shot + "-" + locale + ".webp";
  const pic = <Image unoptimized src={src} width={width} height={height} alt={alt} />;
  return (
    <>
      <button
        type="button"
        className={"shot shot-" + shot}
        onClick={() => dialog.current?.showModal()}
        aria-haspopup="dialog"
        aria-label={(locale === "de" ? "Vergrößern – " : "Enlarge – ") + alt}
      >
        {pic}
        <span>
          <Icon name="zoom" />
        </span>
      </button>
      <dialog
        aria-label={alt}
        ref={dialog}
        className="viewer"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          aria-label={locale === "de" ? "Schließen" : "Close"}
        >
          <Icon name="close" />
        </button>
        {pic}
      </dialog>
    </>
  );
}
