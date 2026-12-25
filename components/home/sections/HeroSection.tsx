"use client";

import { useEffect } from "react";
import GithubIcon from "@/components/icons/Size19pxIcon";
import DownloadButton from "../layout/DownloadButton";
import BrowserDemo from "./BrowserDemo";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  useEffect(() => {
    const sync = () => document.documentElement.toggleAttribute("data-scrolled", window.scrollY > 24);
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => {
      window.removeEventListener("scroll", sync);
      document.documentElement.removeAttribute("data-scrolled");
    };
  }, []);

  return (
    <section id="hero" aria-labelledby="hero-title" className={styles.hero}>
      <div className={styles.inner}>
        <h1 id="hero-title">Your tabs, side by side.</h1>
        <p>Keep a lesson open beside your code. Drag the divider to give either page more room. Micro is free and open source for Windows.</p>
        <div className={styles.actions}>
          <DownloadButton className={styles.download} />
          <a href="https://github.com/MicroBrowser/Micro"><GithubIcon /> Star on GitHub</a>
        </div>
        <div className={styles.preview}>
          <BrowserDemo windowClass={"hero-window " + styles.window} renderToggle={(split, toggle) => (
            <button type="button" className={styles.try} aria-pressed={split} onClick={toggle}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <rect x="2" y="3" width="20" height="18" rx="3" /><path d="M12 3v18"/>
              </svg>
              {split ? "Back to New Tab" : "Try Split View"}
            </button>
          )} />
        </div>
      </div>
    </section>
  );
}
