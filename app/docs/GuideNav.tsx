"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type Item = { title: string; group: string; href: string; slug: string; keywords: string };

const symbols: Record<string, string> = {
  "Getting started": "M7 5l9 7-9 7z M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0",
  Workspace: "M3 4h18v16H3zM3 10h18M10 10v10",
  Browsing: "M3 4h18v16H3zM3 9h18M8 9v11",
  Preferences: "M3 7h6m4 0h8M3 17h10m4 0h4M9 4h4v6H9zM13 14h4v6h-4z",
  Reference: "M4 3h16v18H4zM8 8h8M8 12h8M8 16h4",
};
function Icon({ path }: { path: string }) {
  return <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={path}/></svg>;
}

export default function GuideNav({ items, current }: { items: Item[]; current: string }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const groups = [...new Set(items.map(item => item.group))];
  const [expanded, setExpanded] = useState([items.find(item => item.slug === current)?.group]);
  const terms = query.trim().toLowerCase().split(/\s+/);
  const matches = items.filter(item => terms.every(term => (item.title + " " + item.keywords).toLowerCase().includes(term)))
    .sort((a,b) => Number(b.title.toLowerCase().includes(query.trim().toLowerCase())) - Number(a.title.toLowerCase().includes(query.trim().toLowerCase())));

  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        input.current?.focus();
        input.current?.select();
      } else if (e.key === "Escape") { setOpen(false); setQuery(""); }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);

  useEffect(() => {
    const menu = list.current;
    if (!menu) return;
    if (query) menu.scrollTop = 0;
    else menu.querySelector('[aria-current="page"]')?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [current, open, query]);

  const link = (item: Item) => (
    <Link href={item.href} key={item.slug} aria-current={item.slug === current ? "page" : undefined}>
      <Icon path="M5 3h9l5 5v13H5zM14 3v6h5M9 13h6m-6 4h4"/>{item.title}
    </Link>
  );
  return (
    <>
      <div className="guide-search">
        <Icon path="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6"/>
        <input ref={input} type="search" aria-label="Search documentation" placeholder="Search" value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter" && query && matches.length) router.push(matches[0].href); }} />
        <kbd>Ctrl K</kbd>
        <button aria-expanded={open || !!query} aria-controls="guide-list" onClick={() => { setQuery(""); setOpen(!open && !query); }}>
          {open || query ? "Close ×" : "Guides ↓"}
        </button>
      </div>
      <div id="guide-list" ref={list} data-open={open || !!query}>
        {query ? matches.length ? matches.map(link) : <p role="status" className="p-5">No matching guides.</p> :
          groups.map(group => (
            <div key={group}>
              <button aria-expanded={expanded.includes(group)} onClick={() => setExpanded(prev => prev.includes(group) ? prev.filter(g => g !== group) : [...prev, group])}>
                <Icon path={symbols[group] ?? symbols.Reference}/>{group}<Icon path="M6 9l6 6 6-6"/>
              </button>
              <div hidden={!expanded.includes(group)}>{items.filter(item => item.group === group).map(link)}</div>
            </div>
          ))}
      </div>
    </>
  );
}
