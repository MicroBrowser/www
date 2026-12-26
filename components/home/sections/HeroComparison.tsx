"use client";

import { useEffect, useState } from "react";
import BrowserLabel from "./BrowserLabel";
import { browsers } from "./windowsResults";
import styles from "./HeroStage.module.css";

const [micro, ...others] = browsers;
const comparisons = others.map((browser, index) => {
  const metric = index % 2 === 0 ? "memory" : "disk";
  return {
    browser,
    ratio: (browser[metric] / micro[metric]).toFixed(1),
    label: metric === "memory" ? "on RAM" : "on disk",
    savings: Math.round(100 * (1 - micro[metric] / browser[metric])),
  };
});

export default function HeroComparison() {
  const [index, setIndex] = useState(0);
  const { browser, ratio, label, savings } = comparisons[index];

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const timer = setInterval(() => {
      if (!document.hidden && !motion.matches) {
        setIndex(i => (i + 1) % comparisons.length);
      }
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={styles.comparison}>
      <a href="#benchmarks" title={`Micro used ${savings}% less ${label === "on disk" ? "disk space" : "memory with no sites open"} than ${browser.edition} in our Windows tests of Micro ${micro.version}.`}>
        <span key={browser.name}>
          <strong>{ratio}× lighter</strong> {label} than <BrowserLabel name={browser.name} />.
        </span>
      </a>
    </div>
  );
}
