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

const demos = {split:Split, spaces:Spaces, tabs:Tabs, pets:Pets};
export default function FeatureDemo({name}:{name:keyof typeof demos}) {
  const Demo = demos[name];
  return <div className={styles.stage} data-demo={name}><Demo /></div>;
}
