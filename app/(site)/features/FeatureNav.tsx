"use client";

import { useActiveSection } from "@/components/useActiveSection";
import FeatureIcon from "@/components/icons/FeatureIcon";
import styles from "./features.module.css";

export default function FeatureNav({ entries }: { entries: [string, string][] }) {
  const active = useActiveSection(".site-content", entries.map(([id]) => id));
  const categories = entries.map(([id,title]) => (
    <a href={"#" + id} key={id} aria-current={active === id ? "location" : undefined}>
      <FeatureIcon name={id} />{title}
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
