"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef, useState } from "react";
import styles from "./BrowserDemo.module.css";

type Tab = [icon: string, title: string];
const pages: Tab[] = [
  ["site", "MicroBrowser"],
  ["yc", "Y Combinator"],
  ["things", "Things"],
  ["cs", "CS50 · Harvard"],
  ["trail", "Yosemite National Park"],
];
const spaces: {name: string; pins: Tab[]; tabs: Tab[]}[] = [
  { name: "Work", pins: [["github","GitHub"],["figma","Figma"],["notion","Notion"],["wiki","Wikipedia"]],
    tabs: [["mdn","MDN · CSS Grid"],["github","GitHub CLI manual"],["ai","ML model cards"],["cs","CS50 · Harvard"],["yc","Y Combinator"],["docs","Project notes"]] },
  { name: "Hobbies", pins: [["yt","YouTube"],["vimeo","Vimeo"],["github","GitHub"],["spotify","Spotify"]],
    tabs: [["yt","Freestyle football"],["notion","Weekend training log"],["vimeo","Lighting a short film"],["film","DaVinci Resolve"],["code","Creative coding · p5.js"],["github","Weekend projects"]] },
  { name: "Personal", pins: [["spotify","Spotify"],["maps","Maps"],["calendar","Calendar"],["yt","YouTube"]],
    tabs: [["yt","Ronaldo · Goal highlights"],["yt","Neymar · Best skills"],["food","Dinner recipes"],["garden","Garden planner"],["met","Museum tickets"],["trail","Hiking trails"]] },
];
const tour = [[0], [1], [1, 2], [3], [3, 4], [4]];
const pinned = [1, 2, 3, 4];

function Icon({ id }: { id: string }) {
  return <Image alt="" width={32} height={32} unoptimized={id !== "site"}
    src={id === "site" ? "/icon-512.png" : "/demo/icons/" + id + ".png"} />;
}

type SidebarProps = {
  index: number;
  tabs: Tab[];
  active: number[];
  select: (id: number) => void;
  add: () => void;
  hero?: boolean;
};

function Sidebar({ index, tabs, active, select, add, hero }: SidebarProps) {
  const { name, pins } = spaces[index];
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = list.current;
    const row = node?.children[active[active.length - 1]] as HTMLElement | undefined;
    if (!node || !row) return;
    const top = row.offsetTop;
    if (top < node.scrollTop) node.scrollTop = top;
    else if (top + row.offsetHeight > node.scrollTop + node.clientHeight)
      node.scrollTop = top + row.offsetHeight - node.clientHeight;
  }, [active, tabs.length]);
  return (
    <div className={styles.panel} data-space={index} role="group" aria-label={name + " space"}>
      <div className={styles.pins}>
        {(hero ? pinned.map(i => pages[i]) : pins).map(([id, title], i) =>
          <button type="button" key={id} title={title} aria-label={"Pinned " + title}
            aria-pressed={active.includes(hero ? pinned[i] : -i - 1)}
            onClick={() => select(hero ? pinned[i] : -i - 1)}><Icon id={id} /></button>)}
      </div>
      <div className={styles.label}>
        <span>{name[0]}</span>{name}
        <button type="button" title="New tab" aria-label={"New tab in " + name} onClick={add}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14M12 5v14"/></svg>
        </button>
      </div>
      <div ref={list} className={styles.tabs}>
        {tabs.map(([id, title], i) => (
          <button type="button" key={i} aria-pressed={active.includes(i)} onClick={() => select(i)}>
            <Icon id={id} /><span>{title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function SpaceDemo({ index }: { index: number }) {
  const [tabs, setTabs] = useState(spaces[index].tabs);
  const [active, setActive] = useState(0);
  return <div className={styles.card}>
    <Sidebar index={index} tabs={tabs} active={[active]} select={setActive}
      add={() => { setTabs([...tabs, ["site", "New Tab"]]); setActive(tabs.length); }} />
  </div>;
}

const urls = ["microbrowser.vercel.app", "ycombinator.com", "culturedcode.com", "cs50.harvard.edu", "nps.gov/yose"];

function SearchDemo({ tabs, close, visit }: { tabs: Tab[]; close: () => void; visit: (id: number) => void }) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const results = tabs.map(([icon, title], id) => ({ icon, title, id }))
    .filter(({ title, id }) => (title + " " + (urls[id] ?? "")).toLowerCase().includes(query.trim().toLowerCase()))
    .slice(0, 5);
  return (
    <div className={styles.shade} onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <div className={styles.search} role="dialog" aria-label="Search preview" onKeyDown={e => {
        if (e.key === "Escape") close();
        if (e.key === "Enter" && results[index]) visit(results[index].id);
        if (results.length && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
          e.preventDefault();
          setIndex((index + (e.key === "ArrowUp" ? -1 : 1) + results.length) % results.length);
        }
      }}>
        <div className={styles.field}>
          <SearchIcon />
          <input type="text" placeholder="Search or enter URL" aria-label="Search preview tabs" value={query}
            onChange={e => { setQuery(e.target.value); setIndex(0); }} />
          <button aria-label="Close search" onClick={close}>Esc</button>
        </div>
        {results.map(({ id, title, icon }, i) =>
          <button className={styles.result} data-selected={index === i} key={id} onClick={() => visit(id)}>
            <Icon id={icon}/>{title}<small>Switch to tab</small>
          </button>)}
        {!results.length && <p>No matching tabs in this preview.</p>}
      </div>
    </div>
  );
}

function SearchIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="8" cy="8" r="5.8"/><path d="m12 12 5 5"/></svg>;
}

function visitPage(history: number[][], ids: number[]) {
  return [...history.slice(-19), ids];
}

export default function BrowserDemo({ searchPreview = false }: { searchPreview?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const [history, setHistory] = useState([tour[0]]);
  const active = history[history.length - 1];
  const [forward, setForward] = useState<number[][]>([]);
  const [revision, setRevision] = useState(0);
  const [collapsed, setCollapsed] = useState(false);
  const [search, setSearch] = useState(searchPreview);
  const [playing, setPlaying] = useState(!searchPreview);
  const [tabs, setTabs] = useState(pages);
  const [ratio, setRatio] = useState(50);
  const step = useRef(0);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const stop = () => { if (motion.matches) setPlaying(false); };
    stop();
    motion.addEventListener("change", stop);
    return () => motion.removeEventListener("change", stop);
  }, []);

  useEffect(() => {
    if (!playing || !root.current) return;
    let timer: number;
    let visible = false;
    function update() {
      clearInterval(timer);
      if (visible && !document.hidden) timer = window.setInterval(() => {
        step.current = (step.current + 1) % tour.length;
        setRatio(50);
        const next = tour[step.current];
        setHistory(prev => visitPage(prev, next));
        setForward([]);
      }, 4200);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(root.current);
    document.addEventListener("visibilitychange", update);
    return () => {
      clearInterval(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [playing]);

  function show(ids: number[]) {
    setPlaying(false);
    setRatio(50);
    setSearch(false);
    setForward([]);
    setHistory(visitPage(history, ids));
  }
  function openSearch() {
    setPlaying(false);
    setSearch(true);
    requestAnimationFrame(() => root.current?.querySelector<HTMLInputElement>("input[type=text]")?.focus({ preventScroll: true }));
  }
  const toggleIcon = <svg viewBox="0 0 20 20" aria-hidden="true"><rect x="1" y="2" width="18" height="16" rx="3"/><path d="M7 2v16"/></svg>;
  const split = active.length === 2;
  return (
    <div ref={root} className={styles.browser} role="group" aria-label="Interactive MicroBrowser preview"
      onKeyDown={e => {
        if (e.ctrlKey && e.key.toLowerCase() === "l") { e.preventDefault(); openSearch(); }
      }}>
      {search && <SearchDemo tabs={tabs} close={() => {
        setSearch(false);
        root.current?.querySelector<HTMLButtonElement>(collapsed ? "." + styles.restore : "." + styles.address)?.focus({ preventScroll: true });
      }} visit={id => show([id])} />}
      {collapsed && <button className={styles.restore} aria-label="Show sidebar" onClick={() => setCollapsed(false)}>{toggleIcon}</button>}
      <div hidden={collapsed} className={styles.rail}>
        <div className={styles.toolbar}>
          <button aria-label="Hide sidebar" onClick={() => setCollapsed(true)}>{toggleIcon}</button>
          <button aria-label="Back" disabled={history.length < 2} onClick={() => {
            setPlaying(false);
            setForward([...forward, active]);
            setHistory(history.slice(0, -1));
          }}><svg viewBox="0 0 20 20"><path d="M17 10H3m6-6-6 6 6 6"/></svg></button>
          <button aria-label="Forward" disabled={!forward.length} onClick={() => {
            show(forward[forward.length - 1]);
            setForward(forward.slice(0, -1));
          }}><svg viewBox="0 0 20 20"><path d="M3 10h14m-6-6 6 6-6 6"/></svg></button>
          <button aria-label="Reload" onClick={() => { setPlaying(false); setRevision(revision + 1); }}>
            <svg viewBox="0 0 20 20"><path d="M17 8a7 7 0 1 0-.4 5M17 3v5h-5"/></svg>
          </button>
        </div>
        <button className={styles.address} aria-label="Search or edit address" onClick={openSearch}>
          <SearchIcon/><span>{urls[active[0]] ?? "Search or enter URL"}</span><kbd>Ctrl+L</kbd>
        </button>
        <Sidebar hero index={0} tabs={tabs} active={active} select={i => show([i])}
          add={() => { setTabs([...tabs, ["site", "New Tab"]]); show([tabs.length]); }} />
        <div className={styles.controls}>
          <button type="button" aria-label={playing ? "Pause demo" : "Play demo"} onClick={() => setPlaying(!playing)}>
            <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d={playing ? "M4 3h4v14H4zm8 0h4v14h-4z" : "M5 3l12 7-12 7z"}/></svg>
          </button>
          <button type="button" aria-pressed={split} aria-label="Split view"
            onClick={() => show(split ? [active[0]] : [active[0], (active[0] + 1) % pages.length])}>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="2" y="3" width="16" height="14" rx="2"/><path d="M10 3v14"/></svg>
            <span>Split view</span>
          </button>
        </div>
      </div>
      <div key={revision} className={styles.views}>
        {active.map((i, pos) => (
          <Fragment key={i}>
            {pos === 1 && (
              <input type="range" className={styles.divider} aria-label="Split pane width"
                min={32} max={68} value={ratio} onPointerDown={() => setPlaying(false)}
                onChange={e => { setPlaying(false); setRatio(Number(e.target.value)); }} />
            )}
            <div className={styles.pane} style={{ flexGrow: split ? (pos ? 100 - ratio : ratio) / 50 : 1 }}>
            {i === 0 ? (["dark", "light"] as const).map(theme => (
              <Image key={theme} src={theme === "dark" ? "/demo/site.webp" : "/demo/site-light.webp"}
                className={"preview-" + theme} alt="MicroBrowser website preview" fill unoptimized
                loading={theme === "dark" ? "eager" : "lazy"} fetchPriority={theme === "dark" ? "high" : "auto"} />
            )) : i < pages.length ?
              <Image src={"/demo/" + pages[i][0] + (split ? "-narrow" : "") + ".webp"} alt={pages[i][1] + " website preview"} fill
                unoptimized loading="eager" /> :
              (["dark","light"] as const).map(theme => <Image key={theme} src={"/demo/start-" + theme + ".webp"}
                alt="MicroBrowser new tab" className={"preview-" + theme} fill sizes="70vw" />)}
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
