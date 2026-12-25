"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./Demos.module.css";

function Split() {
  const [width, setWidth] = useState(48);
  return (
    <div className={styles.split}>
      <div style={{width: width + "%"}} className={styles.scene}>
        <strong>Lisbon</strong>
        <span>Portugal</span>
      </div>
      <div className={styles.notes}>
        <strong>Day one</strong>
        <span>09:00 · Bakery</span>
        <span>11:00 · Alfama</span>
        <span>16:00 · Tram 28</span>
      </div>
      <input aria-label="Left pane width" type="range" min="28" max="72" value={width}
        aria-valuetext={width + "%"} onChange={event => setWidth(event.target.valueAsNumber)} />
      <span aria-hidden="true" className={styles.divider} style={{left:width + "%"}}>‹ ›</span>
    </div>
  );
}

const spaces = [
  {name:"Work", color:"#5858c6", pages:[["figma","Design review"],["github","Pull requests"],["calendar","Team calendar"]]},
  {name:"Weekend", color:"#217456", pages:[["trail","Trail guide"],["maps","Walking routes"],["food","Picnic ideas"]]},
  {name:"Study", color:"#a94a21", pages:[["mdn","CSS Grid"],["docs","Reading list"],["notion","Lecture notes"]]},
];

function Spaces() {
  const [space, select] = useState(spaces[0]);
  return (
    <div className={styles.panel}>
      <div className={styles.choices} role="group" aria-label="Switch spaces">
        {spaces.map(item => <button key={item.name} aria-pressed={item === space}
          style={item === space ? {background:item.color} : undefined} onClick={()=>select(item)}>{item.name}</button>)}
      </div>
      <div key={space.name} aria-live="polite" className={styles.pages}>
        {space.pages.map(([icon,title]) => <div key={title} className={styles.row}>
          <Image src={"/demo/icons/"+icon+".png"} alt="" width={20} height={20} unoptimized />{title}
        </div>)}
      </div>
    </div>
  );
}

const initial = ["Trip notes","Train times","City guide"];
function Tabs() {
  const [tabs, setTabs] = useState(initial);
  const [pins, setPins] = useState<string[]>(["Train times"]);
  function toggle(title:string) {
    setPins(pins.includes(title) ? pins.filter(pin=>pin!==title) : [...pins,title]);
  }
  return (
    <div className={styles.panel}>
      <div className={styles.top}>My tabs <button onClick={()=>{setTabs(initial);setPins(["Train times"]);}}>Reset</button></div>
      <div aria-live="polite">
        {[...pins,...tabs.filter(tab=>!pins.includes(tab))].map(title => (
          <div key={title} className={styles.row}>
            <button aria-label={"Pin "+title} aria-pressed={pins.includes(title)} onClick={()=>toggle(title)}>
              <svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill={pins.includes(title)?"currentColor":"none"} strokeWidth="1.7" strokeLinejoin="round">
                <path d="M8 3h8l-1 8 4 4H5l4-4zM12 15v7"/>
              </svg>
            </button>
            {title}
            <button aria-label={"Close "+title} onClick={()=>{setTabs(tabs.filter(tab=>tab!==title));setPins(pins.filter(pin=>pin!==title));}}>×</button>
          </div>
        ))}
        {!tabs.length && <p>All tabs closed. Select Reset to start again.</p>}
      </div>
    </div>
  );
}

function Pets() {
  const [pet, choose] = useState("Rusty");
  const [reaction, react] = useState(0);
  return (
    <div className={styles.pets}>
      <button aria-label={"Play with "+pet} className={styles.pet} onClick={()=>react(n=>n+1)}>
        <Image key={pet+reaction} src={"/demo/"+pet+".svg"} width={96} height={96} unoptimized alt="" />
      </button>
      <div className={styles.choices} role="group" aria-label="Choose a pet">
        {["Rusty","Maple","Mochi"].map(name=><button key={name} aria-pressed={name===pet} onClick={()=>choose(name)}>{name}</button>)}
      </div>
    </div>
  );
}

function Peek() {
  const [open, setOpen] = useState(false);
  return (
    <button type="button" className={styles.peek} aria-expanded={open}
      aria-label={open ? "Close trail preview" : "Preview the Yosemite trail guide"}
      onClick={() => setOpen(!open)}
      onKeyDown={event => { if (event.key === "Escape") setOpen(false); }}>
      <span className="block font-semibold tracking-tight text-[6cqw] leading-tight">A day in Yosemite</span>
      Start early and follow the <span className="underline underline-offset-4">valley trail guide</span> to the first overlook.
      <span className="mt-[3cqw] block text-[max(11px,2.6cqw)] font-medium">Preview link ↗</span>
      {open && <span className={styles.preview}>
        <Image src="/demo/trail.webp" fill unoptimized alt="Yosemite National Park" className="object-cover object-top" />
        <span className="absolute right-2 top-2 rounded-full bg-black/80 px-3 py-1 text-sm text-white">Close ×</span>
      </span>}
    </button>
  );
}

const wallpapers = ["fjord", "dunes", "cedars"];
function Wallpaper() {
  const [active, choose] = useState(wallpapers[0]);
  return (
    <div className={styles.wallpaper}>
      {wallpapers.map(name => (
        <Image key={name} src={"/demo/" + name + ".jpg"} alt="" fill unoptimized
          className={"object-cover motion-safe:transition-opacity motion-safe:duration-500 " + (active === name ? "opacity-100" : "opacity-0")} />
      ))}
      <div className="relative text-center text-white [text-shadow:0_2px_14px_#0009]">
        <div className="text-[11cqw] font-medium tracking-tight">08:24</div>
        <div className="text-[4cqw]">Good morning</div>
      </div>
      <div role="group" aria-label="Preview a wallpaper" className="absolute bottom-[5%] flex gap-1 rounded-full bg-black/60 p-1 text-xs text-white">
        {wallpapers.map(name => (
          <button key={name} aria-pressed={active === name} onClick={() => choose(name)}
            className="px-2 py-2 capitalize aria-pressed:bg-white aria-pressed:text-black">{name}</button>
        ))}
      </div>
    </div>
  );
}

const demos = {peek:Peek, wallpaper:Wallpaper, split:Split, spaces:Spaces, tabs:Tabs, pets:Pets};
export default function FeatureDemo({name}:{name:keyof typeof demos}) {
  const Demo = demos[name];
  return <div className={styles.stage} data-demo={name}><Demo /></div>;
}
