"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef, useState } from "react";
import FocusStory, { storySteps } from "./FocusStory";
import styles from "./BrowserDemo.module.css";

type Tab = [icon: string, title: string];
const pages: Tab[] = [
  ["site", "MicroBrowser"],
  ["youtube", "YouTube · NASA"],
  ["github-dark", "MicroBrowser/Micro · GitHub"],
  ["cs", "CS50 · Harvard"],
  ["trail", "Yosemite National Park"],
];
const spaces: {name: string; pins: Tab[]; tabs: Tab[]}[] = [
  { name: "Work", pins: [["calendar","Calendar"],["docs","Docs"],["notion","Notion"],["figma","Figma"]],
    tabs: [["calendar","Team calendar"],["docs","Meeting notes"],["notion","Project plan"],["figma","Design review"],["docs","Weekly update"]] },
  { name: "Travel", pins: [["maps","Maps"],["trail","Trails"],["met","Museums"],["food","Restaurants"]],
    tabs: [["maps","Weekend route"],["trail","Yosemite hikes"],["docs","Packing list"],["food","Dinner spots"],["calendar","Train tickets"]] },
  { name: "Everyday", pins: [["spotify","Spotify"],["yt","YouTube"],["food","Recipes"],["wiki","Wikipedia"]],
    tabs: [["spotify","Morning playlist"],["food","Weeknight recipes"],["docs","Shopping list"],["yt","Watch later"],["wiki","Reading list"]] },
];
const tour = storySteps.map(({ tab }) => [tab ?? pages.length]);
const pinned = [1, 2, 4, 3];

function Icon({ id }: { id: string }) {
  return <Image alt="" width={32} height={32} unoptimized={id !== "site"}
    src={id === "site" ? "/icon-512.png" : "/demo/icons/" + id + (id === "youtube" || id === "github-dark" ? ".svg" : ".png")} />;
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

function SpaceDemo({ index }: { index: number }) {
  const [tabs, setTabs] = useState(spaces[index].tabs);
  const [active, setActive] = useState(0);
  return <div className={styles.card}>
    <Sidebar index={index} tabs={tabs} active={[active]} select={setActive}
      add={() => { setTabs([...tabs, ["site", "New Tab"]]); setActive(tabs.length); }} />
  </div>;
}

export function SpacesPreview() {
  const track = useRef<HTMLDivElement>(null);
  const [current, select] = useState(0);

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    function update() {
      if (!element) return;
      const { top, height } = element.getBoundingClientRect();
      const stage = element.firstElementChild as HTMLElement;
      const distance = height - stage.offsetHeight;
      const progress = (parseFloat(getComputedStyle(stage).top) - top) / distance;
      select(Math.round(Math.max(0, Math.min(1, progress)) * (spaces.length - 1)));
    }
    const observer = new ResizeObserver(update);
    observer.observe(element);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div ref={track} className={styles.spaceTrack}>
      <div className={styles.spaceStage}>
        {spaces.map(({ name }, index) => {
          const position = (index - current + spaces.length) % spaces.length;
          return (
            <div key={name} inert={position !== 0} className={styles.spaceItem}
              data-position={position === 0 ? "center" : position === 1 ? "right" : "left"}>
              <SpaceDemo index={index} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
const urls = ["microbrowser.app", "youtube.com", "github.com/MicroBrowser/Micro", "cs50.harvard.edu", "nps.gov/yose"];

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

function YouTubePreview({ onPlay }: { onPlay: () => void }) {
  const [playing, play] = useState(false);
  return (
    <div className={styles.youtube}>
      <div className={styles.siteHead}><Icon id="youtube" />YouTube</div>
      {playing ? (
        <iframe title="NASA splashdown on YouTube" src="https://www.youtube.com/embed/PLc3_vxTNmM?autoplay=1&mute=1&playsinline=1"
          allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
      ) : (
        <button aria-label="Play NASA splashdown on YouTube" onClick={() => { play(true); onPlay(); }}>
          <Icon id="youtube" />
        </button>
      )}
      <strong>SpaceX Dragon Endeavour Splashdown in 4K</strong>
      <p>NASA</p>
    </div>
  );
}

function GitHubPreview() {
  return (
    <div className={styles.github}>
      <div className={styles.siteHead}><Icon id="github-dark" />MicroBrowser / Micro</div>
      <div className={styles.repo}>
        <b>main</b>
        {[".github", "assets", "benchmark", "docs", "public", "src", "src-tauri", "LICENSE", "README.md"].map(item =>
          <div key={item}><span aria-hidden="true">{item.includes(".md") || item === "LICENSE" ? "▤" : "■"}</span>{item}</div>)}
      </div>
      <a href="https://github.com/MicroBrowser/Micro" target="_blank" rel="noreferrer">Open on GitHub ↗</a>
    </div>
  );
}

function visitPage(history: number[][], ids: number[]) {
  return [...history.slice(-19), ids];
}

export default function BrowserDemo({ searchPreview = false, splitPreview = false }: { searchPreview?: boolean; splitPreview?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const [history, setHistory] = useState([splitPreview ? [1, 2] : searchPreview ? [0] : tour[0]]);
  const active = history[history.length - 1];
  const [forward, setForward] = useState<number[][]>([]);
  const [revision, setRevision] = useState(0);
  const [collapsed, setCollapsed] = useState(false);
  const [search, setSearch] = useState(searchPreview);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [interaction, setInteraction] = useState(0);
  const [watching, setWatching] = useState(false);
  const playing = !watching && !splitPreview && !searchPreview && !search && !reducedMotion;
  const [tabs, setTabs] = useState<Tab[]>(searchPreview || splitPreview ? pages : [...pages, ["site", "New Tab"]]);
  const [ratio, setRatio] = useState(50);
  const [step, setStep] = useState(0);
  const story = playing && !interaction ? storySteps[step] : undefined;

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(motion.matches);
    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => motion.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    if (!playing || interaction || !root.current) return;
    let timer: number;
    let visible = false;
    function update() {
      clearTimeout(timer);
      if (visible && !document.hidden) timer = window.setTimeout(() => {
        const index = (step + 1) % tour.length;
        setStep(index);
        setRatio(50);
        const next = tour[index];
        setHistory(prev => visitPage(prev, next));
        setForward([]);
      }, storySteps[step].duration);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(root.current);
    document.addEventListener("visibilitychange", update);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [playing, interaction, step]);

  useEffect(() => {
    if (!interaction || !playing) return;
    const resume = window.setTimeout(() => {
      setHistory([tour[0]]);
      setForward([]);
      setStep(0);
      setInteraction(0);
    }, 12000);
    return () => clearTimeout(resume);
  }, [interaction, playing]);

  function show(ids: number[]) {
    setWatching(false);
    setRatio(50);
    setSearch(false);
    setForward([]);
    setHistory(visitPage(history, ids));
  }
  function openSearch() {
    setSearch(true);
    requestAnimationFrame(() => root.current?.querySelector<HTMLInputElement>("input[type=text]")?.focus({ preventScroll: true }));
  }
  const toggleIcon = <svg viewBox="0 0 20 20" aria-hidden="true"><rect x="1" y="2" width="18" height="16" rx="3"/><path d="M7 2v16"/></svg>;
  const split = active.length === 2;
  return (
    <div ref={root} className={styles.browser} role="group" aria-label="Interactive MicroBrowser preview"
      onPointerDown={e => { if ((e.target as Element).closest("button,input")) setInteraction(n => n + 1); }}
      onKeyDown={e => {
        setInteraction(n => n + 1);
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
            setForward([...forward, active]);
            setHistory(history.slice(0, -1));
          }}><svg viewBox="0 0 20 20"><path d="M17 10H3m6-6-6 6 6 6"/></svg></button>
          <button aria-label="Forward" disabled={!forward.length} onClick={() => {
            show(forward[forward.length - 1]);
            setForward(forward.slice(0, -1));
          }}><svg viewBox="0 0 20 20"><path d="M3 10h14m-6-6 6 6-6 6"/></svg></button>
          <button aria-label="Reload" onClick={() => { setRevision(revision + 1); }}>
            <svg viewBox="0 0 20 20"><path d="M17 8a7 7 0 1 0-.4 5M17 3v5h-5"/></svg>
          </button>
        </div>
        <button className={styles.address} aria-label="Search or edit address" onClick={openSearch}>
          <SearchIcon/><span>{story?.address ?? urls[active[0]] ?? "Search or enter URL"}</span><kbd>Ctrl+L</kbd>
        </button>
        <Sidebar hero index={0} tabs={story ? tabs.map((tab, i): Tab => i === pages.length ? ["site", story.title] : tab) : tabs} active={active} select={i => show([i])}
          add={() => { setTabs([...tabs, ["site", "New Tab"]]); show([tabs.length]); }} />
        <div className={styles.controls}>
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
              <input type="range" className={styles.divider} aria-label="Split pane size"
                min={32} max={68} value={ratio}
                onChange={e => { setRatio(Number(e.target.value)); }} />
            )}
            <div className={styles.pane} style={{ flexGrow: split ? (pos ? 100 - ratio : ratio) / 50 : 1 }}>
            {story && step > 0 ? <FocusStory step={step} /> : i === 0 ? (
              <Image src="/demo/home-dark.webp" alt="MicroBrowser website preview" fill unoptimized loading="eager" fetchPriority="high" />
            ) : i === 1 ? <YouTubePreview onPlay={() => setWatching(true)} /> : i === 2 ? <GitHubPreview /> : i < pages.length ?
              <Image src={"/demo/" + pages[i][0] + (split ? "-narrow" : "") + ".webp"} alt={pages[i][1] + " website preview"} fill
                unoptimized loading="eager" /> :
              <div className={styles.newTab}>
                <span>Good morning</span>
                <strong>9:41 AM</strong>
                <button onClick={openSearch}><SearchIcon />Search or enter a website</button>
                <small>Ads &amp; trackers blocked today · 0</small>
              </div>}
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
