"use client";

import { useLayoutEffect, useState } from "react";

export default function ThemePicker() {
  const [light, setLight] = useState(false);
  useLayoutEffect(() => {
    function sync() {
      try {
        const saved = localStorage.getItem("micro-theme") === "light";
        document.documentElement.dataset.theme = saved ? "light" : "dark";
        setLight(saved);
      } catch {
        // A blocked storage API should not prevent switching themes locally.
      }
    }
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener("pageshow", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("pageshow", sync);
    };
  }, []);

  function toggle() {
    const next = light ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    setLight(!light);
    try {
      localStorage.setItem("micro-theme", next);
    } catch {
      // The current page still switches when storage is unavailable.
    }
  }

  const label = light ? "Switch to dark mode" : "Switch to light mode";
  return (
    <button type="button" onClick={toggle} aria-label={label} title={label}
      className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-ink/15 text-ink/75 transition-colors hover:border-ink/30 hover:bg-ink/5 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
      <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" aria-hidden="true">
        {light ? <path d="M21 13a9 9 0 1 1-10-10 7.5 7.5 0 0 0 10 10Z"/>
          : <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/></>}
      </svg>
    </button>
  );
}
