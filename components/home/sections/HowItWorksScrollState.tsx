"use client";

import { useEffect } from "react";

export default function HowItWorksScrollState() {
  useEffect(() => {
    const section = document.querySelector<HTMLElement>("#how-it-works");
    if (!section) return;

    const panels = Array.from(section.querySelectorAll<HTMLElement>("[data-index]"));
    const steps = Array.from(section.querySelectorAll<HTMLOListElement>("ol"))[0]?.querySelectorAll("li");
    if (!steps?.length || panels.length < 3) return;

    const desktop = window.matchMedia("(min-width: 1024px)");
    const activate = (active: number) => {
      steps.forEach((step, index) => {
        const number = step.querySelector<HTMLElement>("span");
        const title = step.querySelector<HTMLElement>("h3");
        const description = step.querySelector<HTMLElement>("div");
        step.classList.toggle("border-ink", index === active);
        step.classList.toggle("border-transparent", index !== active);
        number?.classList.toggle("text-ink/50", index === active);
        number?.classList.toggle("text-ink/25", index !== active);
        title?.classList.toggle("text-ink/85", index === active);
        title?.classList.toggle("text-ink/30", index !== active);
        description?.classList.toggle("grid-rows-[1fr]", index === active);
        description?.classList.toggle("opacity-100", index === active);
        description?.classList.toggle("grid-rows-[0fr]", index !== active);
        description?.classList.toggle("opacity-0", index !== active);
      });
    };

    let current = -1;
    const update = () => {
      if (!desktop.matches) return;
      let nearest = 0;
      let distance = Infinity;
      panels.forEach((panel, index) => {
        const { top, height } = panel.getBoundingClientRect();
        const delta = Math.abs(top + height * 0.3 - window.innerHeight / 2);
        if (delta < distance) {
          distance = delta;
          nearest = index;
        }
      });
      if (nearest !== current) activate(nearest);
      current = nearest;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      activate(0);
    };
  }, []);

  return null;
}
