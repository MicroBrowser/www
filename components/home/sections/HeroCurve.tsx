"use client";

import { useEffect, useRef } from "react";

export default function HeroCurve() {
  const curve = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = curve.current;
    if (!element) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let last = -1;
    function update() {
      const progress = Math.min(1, Math.max(0, window.scrollY / 140));
      const value = reduced.matches && progress > 0 ? 1 : progress;
      if (last === value) return;
      last = value;
      element?.style.setProperty("--reveal", String(value));
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    reduced.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  return <div aria-hidden="true" ref={curve} className="hero-curve" />;
}
