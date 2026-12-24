"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import SectionLink from "./SectionLink";
import Image from "next/image";
import GithubIcon from "@/components/icons/Size19pxIcon";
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
        className="flex h-12 cursor-pointer items-center gap-1 text-ink/75 hover:text-accent">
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

export default function Header({ stars }: { stars: React.ReactNode }) {
  const pathname = usePathname();
  const current = (url: string) => pathname === url || pathname.startsWith(url + "/");
  return (
    <header className="fixed left-1/2 top-3 z-50 w-full max-w-[var(--site-width)] px-4 md:px-8 xl:px-14 -translate-x-1/2">
      <nav aria-label="Primary" className="flex h-13 items-center justify-between gap-2 rounded-[18px] border border-border bg-background px-2 text-[15px] font-medium tracking-[-.02em] text-ink shadow-sm sm:gap-4 sm:px-5">
        <Link href="/" aria-label="MicroBrowser home" className="flex items-center gap-2.5 justify-self-start text-[17px] font-semibold tracking-tight">
          <Image src="/icon-512.png" width={32} height={32} loading="eager" className="size-8" alt="" />
          <span>MicroBrowser</span>
        </Link>
        <div className="hidden items-center gap-5 min-[940px]:flex">
          {links.map(([url, title]) => <SectionLink key={url} href={url} aria-current={current(url) ? "page" : undefined} className="flex h-12 items-center whitespace-nowrap text-ink/70 hover:text-ink aria-[current=page]:text-ink">{title}</SectionLink>)}
          <Resources />
        </div>
        <div className="flex items-center shrink-0 gap-1 sm:gap-2">
          <a href="https://github.com/MicroBrowser/Micro" title="Star Micro on GitHub" className="hidden h-10 items-center gap-1.5 rounded-full px-2 hover:text-accent min-[480px]:flex">
            <GithubIcon /><span className="sr-only">Star Micro on GitHub</span>{stars}
          </a>
          <DownloadAction compact className="inline-flex h-9 cursor-pointer items-center rounded-full bg-ink px-4 max-[420px]:size-9 max-[420px]:justify-center max-[420px]:px-0 max-[420px]:[&_span]:sr-only max-[420px]:[&_svg]:mr-0 text-sm font-medium text-background hover:opacity-90" />
          <details className="min-[940px]:hidden">
            <summary aria-label="Site menu" className="grid size-10 cursor-pointer list-none place-items-center">
              <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
            </summary>
            <div className="absolute inset-x-4 md:inset-x-8 top-full mt-2 rounded-2xl border flex max-h-[calc(100dvh-84px)] flex-col overflow-auto gap-5 bg-card px-5 pt-4 pb-6 shadow-lg">
              {[...links,...resources].map(([url,title]) => <SectionLink key={url} href={url} aria-current={current(url) ? "page" : undefined} onClick={e=>e.currentTarget.closest("details")?.removeAttribute("open")}>{title}</SectionLink>)}
              <a className="min-[480px]:hidden" href="https://github.com/MicroBrowser/Micro">Star on GitHub {stars}</a>
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
}
