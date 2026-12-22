"use client";

import { useActiveSection } from "@/components/useActiveSection";
import styles from "./features.module.css";

export default function FeatureNav({ entries }: { entries: [string, string][] }) {
  const active = useActiveSection(".site-content", entries.map(([id]) => id));
  const categories = entries.map(([id,title],i) => (
    <a href={"#" + id} key={id} aria-current={active === id ? "location" : undefined}>
      <span aria-hidden="true">{id === "faq" ? "?" : String(i + 1).padStart(2,"0")}</span>{title}
    </a>
  ));
  return (
    <nav aria-label="Feature categories">
      <details>
        <summary>Browse categories</summary>
        <div className={styles.categories}>{categories}</div>
      </details>
      <div className={styles.categories}>{categories}</div>
    </nav>
  );
}
