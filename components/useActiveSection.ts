"use client";

import { useEffect, useState } from "react";

export function useActiveSection(container: string, ids: string[]) {
  const key = ids.join(",");
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(container);
    if (!root) return;
    const sections = key.split(",").map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el && root.contains(el));
    if (!sections.length) return;

    function update() {
      if (!root) return;
      const edge = root.getBoundingClientRect().top + Math.min(175, root.clientHeight * .32);
      const atEnd = root.scrollTop > 0 && root.scrollTop + root.clientHeight >= root.scrollHeight - 2;
      const section = atEnd ? sections.at(-1) : sections.findLast(el => el.getBoundingClientRect().top <= edge);
      setActive((section ?? sections[0]).id);
    }

    update();
    root.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      root.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [container, key]);
  return active;
}
