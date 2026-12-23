"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { Icon } from "./Brand";

const blinds = [
  "25 / 50",
  "50 / 100",
  "75 / 150",
  "100 / 200",
  "200 / 400",
  "300 / 600",
  "400 / 800",
  "500 / 1000",
];
const duration = 12 * 60;
const cycle = duration * blinds.length;
const startAt = 3 * duration + 136;

function Control({ type }: { type: "next" | "previous" | "play" | "pause" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      {type === "pause" ? (
        <path d="M5 4h5v16H5zm9 0h5v16h-5z" />
      ) : type === "play" ? (
        <path d="M6 3v18l15-9z" />
      ) : (
        <path
          transform={type === "previous" ? "rotate(180 12 12)" : undefined}
          d="M4 5v14l11-7zM16 5h3v14h-3z"
        />
      )}
    </svg>
  );
}

export default function TimerDemo({ locale }: { locale: Locale }) {
  const de = locale === "de";
  const [elapsed, setElapsed] = useState(startAt);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = requestAnimationFrame(() => setRunning(true));
      return () => cancelAnimationFrame(frame);
    }
  }, []);
  useEffect(() => {
    if (!running) return;
    let last = Date.now();
    const id = window.setInterval(() => {
      const now = Date.now();
      const delta = Math.floor((now - last) / 1000);
      if (delta > 0) {
        last += delta * 1000;
        setElapsed((t) => (t + delta) % cycle);
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);
  const level = Math.floor(elapsed / duration);
  const left = duration - (elapsed % duration);
  const time = [Math.floor(left / 60), left % 60].map((n) => String(n).padStart(2, "0")).join(":");
  function skip(by: number) {
    setElapsed(((level + by + blinds.length) % blinds.length) * duration);
  }
  return (
    <div
      className="tablet"
      role="group"
      aria-label={de ? "Turnieruhr ausprobieren" : "Try the timer"}
    >
      <div className="monitor">
        <div className="monitor-top">
          <span>
            <i className={running ? "dot" : "dot stopped"} />
            {running ? (de ? "Live-Demo" : "Live demo") : de ? "Demo pausiert" : "Demo paused"}
          </span>
          <span>
            <Icon name="users" /> 8 / 8
          </span>
        </div>
        <div className="demo-level">Level {level + 1}</div>
        <div role="timer" className="demo-clock">
          {time}
        </div>
        <div className="track">
          <div style={{ width: (left / duration) * 100 + "%" }} />
        </div>
        <div className="stakes">
          <div>
            Blinds<strong>{blinds[level]}</strong>
          </div>
          <div>
            {de ? "Nächste Blinds" : "Next blinds"}
            <strong>{blinds[(level + 1) % blinds.length]}</strong>
          </div>
        </div>
        <div className="transport">
          <button aria-label={de ? "Voriges Level" : "Previous level"} onClick={() => skip(-1)}>
            <Control type="previous" />
          </button>
          <button
            className="run"
            aria-label={
              running ? (de ? "Demo anhalten" : "Pause demo") : de ? "Demo starten" : "Play demo"
            }
            onClick={() => setRunning(!running)}
          >
            <Control type={running ? "pause" : "play"} />
          </button>
          <button aria-label={de ? "Nächstes Level" : "Next level"} onClick={() => skip(1)}>
            <Control type="next" />
          </button>
        </div>
      </div>
    </div>
  );
}
