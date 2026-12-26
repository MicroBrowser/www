"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import styles from "./Header.module.css";
import SectionLink from "./SectionLink";
import Image from "next/image";
import DownloadAction from "./DownloadAction";

const links = [
  ["/features", "Features"],
  ["/#benchmarks", "Compare"],
  ["/release-notes", "What's New"],
  ["/security", "Security"],
];

const resources = [["/docs", "Docs"], ["/blog", "Blog"]];

function Resources() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative" onMouseEnter={() => setOpen(true)}
      onMouseLeave={event => { if (!event.currentTarget.contains(document.activeElement)) setOpen(false); }}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
      onKeyDown={event => {
        if (event.key === "Escape") {
          setOpen(false);
          event.currentTarget.querySelector("button")?.focus();
        }
      }}>
      <button type="button" aria-expanded={open} aria-controls="resources-links"
        onClick={event => setOpen(event.detail === 0 ? !open : true)}
        className={styles.link}>
        Resources
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>
      </button>
      <div id="resources-links" hidden={!open} className="absolute left-1/2 top-full w-44 -translate-x-1/2 rounded-2xl border border-border bg-card p-2 text-foreground shadow-lg">
        {resources.map(([url, title]) => <Link key={url} href={url} onClick={() => setOpen(false)}
          className="block rounded-xl px-3 py-2 hover:bg-accent/10 focus-visible:bg-accent/10">{title}</Link>)}
      </div>
    </div>
  );
}

export default function Header(/* { stars }: { stars: React.ReactNode } */) {
  const pathname = usePathname();
  const current = (url: string) => pathname === url || pathname.startsWith(url + "/");
  return (
    <header className={styles.nav} data-home={pathname === "/" || undefined}>
      <nav aria-label="Primary" className={styles.bar}>
        <Link href="/" aria-label="MicroBrowser home" className="flex items-center gap-2.5 justify-self-start text-[17px] font-semibold tracking-[-.02em]">
          <Image src="/icon-512.png" width={28} height={28} loading="eager" alt="" />
          <span>MicroBrowser</span>
        </Link>
        <div className={styles.links}>
          {links.map(([url, title]) => <SectionLink key={url} href={url} aria-current={current(url) ? "page" : undefined} className={styles.link}>{title}</SectionLink>)}
          <Resources />
        </div>
        <div className={styles.actions}>
          {/* <a href="https://github.com/MicroBrowser/Micro" title="Star Micro on GitHub" className={styles.star}>
            <span className="sr-only">Star Micro on GitHub</span>{stars}
          </a> */}
          <DownloadAction className={styles.download} />
          <details className="min-[980px]:hidden">
            <summary aria-label="Site menu" className="grid size-9 cursor-pointer list-none place-items-center">
              <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
            </summary>
            <div className="absolute inset-x-4 md:inset-x-8 top-full mt-2 rounded-2xl border flex max-h-[calc(100dvh-84px)] flex-col overflow-auto gap-5 text-ink bg-card px-5 pt-4 pb-6 shadow-lg">
              {[...links,...resources].map(([url,title]) => <SectionLink key={url} href={url} aria-current={current(url) ? "page" : undefined} onClick={e=>e.currentTarget.closest("details")?.removeAttribute("open")}>{title}</SectionLink>)}
              {/* <a className="min-[480px]:hidden" href="https://github.com/MicroBrowser/Micro">Star on GitHub {stars}</a> */}
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
}
