"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import SectionLink from "./SectionLink";
import Image from "next/image";
import GithubIcon from "@/components/icons/Size19pxIcon";
import DownloadAction from "./DownloadAction";
import ThemePicker from "./ThemePicker";

const links = [
  ["/features", "Features"],
  ["/release-notes", "What's New"],
  ["/security", "Security"],
  ["/#get-involved", "Get involved"],
  ["/#faq", "FAQ"],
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
        className="flex h-[60px] cursor-pointer items-center gap-1 text-ink/75 hover:text-accent">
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

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (pathname !== "/") return;
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);
  const current = (url: string) => pathname === url || pathname.startsWith(url + "/");
  return (
    <header className="fixed inset-x-0 top-0 z-50" data-overlay={pathname === "/" && !scrolled}>
      <nav aria-label="Primary" className="mx-auto flex h-14 max-w-[var(--site-width)] items-center justify-between gap-2 px-4 text-[15px] md:h-[60px] md:px-8 xl:px-14">
        <Link href="/" aria-label="MicroBrowser home" className="flex items-center gap-2.5 justify-self-start text-[17px] font-semibold tracking-tight">
          <Image src="/icon-512.png" width={32} height={32} loading="eager" className="size-8" alt="" />
          <span className="max-[379px]:sr-only">MicroBrowser</span>
        </Link>
        <div className="hidden items-center gap-5 min-[1120px]:flex xl:gap-7">
          {links.map(([url, title]) => <SectionLink key={url} href={url} aria-current={current(url) ? "page" : undefined} className="flex h-[60px] items-center whitespace-nowrap border-b-2 border-transparent text-ink/75 hover:text-accent aria-[current=page]:border-accent aria-[current=page]:text-ink">{title}</SectionLink>)}
          <Resources />
        </div>
        <div className="flex items-center shrink-0 gap-1 sm:gap-2">
          <ThemePicker />
          <a href="https://github.com/MicroBrowser/Micro" aria-label="Star Micro on GitHub" className="hidden h-10 items-center gap-1.5 rounded-full px-2 hover:text-accent min-[480px]:flex">
            <GithubIcon /><span className="inline">Star</span>
          </a>
          <DownloadAction compact className="inline-flex h-9 cursor-pointer items-center rounded-full bg-ink px-4 text-sm font-medium text-background hover:opacity-90" />
          <details className="min-[1120px]:hidden">
            <summary aria-label="Site menu" className="grid size-10 cursor-pointer list-none place-items-center">
              <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
            </summary>
            <div className="absolute inset-x-0 top-full flex max-h-[calc(100dvh-60px)] flex-col overflow-auto gap-5 bg-card px-5 pt-4 pb-6 shadow-lg">
              {[...links,...resources].map(([url,title]) => <SectionLink key={url} href={url} aria-current={current(url) ? "page" : undefined} onClick={e=>e.currentTarget.closest("details")?.removeAttribute("open")}>{title}</SectionLink>)}
              <a className="min-[480px]:hidden" href="https://github.com/MicroBrowser/Micro">Star on GitHub</a>
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
}
