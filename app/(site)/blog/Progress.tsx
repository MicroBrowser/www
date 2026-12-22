"use client";

import { useEffect, useState } from "react";
import css from "./blog.module.css";

export default function Progress({ headings }: { headings: string[] }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const sections = document.querySelectorAll("article section[id]");
    const panel = document.querySelector(".site-content");
    function update() {
      let index = 0;
      sections.forEach((el, i) => {
        if (el.getBoundingClientRect().top <= innerHeight * .45) index = i;
      });
      setActive(index);
    }
    update();
    panel?.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      panel?.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <nav aria-label="Article sections" className={css.dots}>
      {headings.map((title, i) => <a key={title} href={"#section-" + (i + 1)} title={title} aria-label={title} aria-current={i === active ? "location" : undefined} />)}
    </nav>
  );
}
