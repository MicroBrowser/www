"use client";

import { useActiveSection } from "@/components/useActiveSection";
import { useEffect, useState } from "react";

export function CopyGuide() {
  const [label, setLabel] = useState("Copy guide");
  useEffect(() => {
    if (label === "Copy guide") return;
    const timer = setTimeout(() => setLabel("Copy guide"), 2200);
    return () => clearTimeout(timer);
  }, [label]);

  async function copy() {
    const article = document.querySelector(".guide-page article");
    if (!article) return;
    const lines = Array.from(article.querySelectorAll("h1, .intro, section h2, section p, .guide-steps, section pre, section a:not(h2 a), section tr"), el => {
      if (el instanceof HTMLOListElement) return Array.from(el.children, (item, i) => (i + 1) + ". " + item.textContent).join("\n");
      if (el instanceof HTMLAnchorElement) return "[" + el.innerText.replace(" ↗", "") + "](" + el.href + ")";
      if (el instanceof HTMLTableRowElement) return "- " + Array.from(el.cells, c => c.innerText).join(" - ");
      if (el.tagName === "PRE") return "```\n" + el.textContent + "\n```";
      return (el.tagName === "H1" ? "# " : el.tagName === "H2" ? "## " : "") + el.textContent;
    });
    try {
      await navigator.clipboard.writeText(lines.join("\n\n"));
      setLabel("Copied");
    } catch { setLabel("Copy failed"); }
  }
  return <button className="copy-guide" onClick={copy} aria-live="polite" title="Copy guide as Markdown">
    <svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden="true">
      <rect x="7" y="7" width="11" height="11" rx="2"/><path d="M4 13H3a1 1 0 0 1-1-1V4a2 2 0 0 1 2-2h8a1 1 0 0 1 1 1v1" />
    </svg>{label}
  </button>;
}

export function Outline({ sections }: { sections: [string,string][] }) {
  const active = useActiveSection(".docs-shell", sections.map(([id]) => id));
  return <nav aria-label="On this page" className="guide-outline">
    <p><svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" aria-hidden="true"><path d="M1 3h14M1 8h9M1 13h12"/></svg>On this page</p>
    {sections.map(([id,label]) => <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}>{label}</a>)}
  </nav>;
}
