"use client";

import { useState } from "react";

const tabs = ["Trip notes", "Train times", "City guide", "Reservations", "Packing list", "Walking routes", "Museum hours"];
const pins = ["Mail", "Calendar", "Music"];
const paths = [
  "M3 5h18v14H3z M3 6l9 7 9-7",
  "M4 5h16v16H4z M4 10h16 M8 3v4 M16 3v4 M9 15h6",
  "M9 17V6l11-2v11 M9 17a3 3 0 1 1-3-3h3 M20 15a3 3 0 1 1-3-3h3",
];

export default function TabDemo() {
  const [active, setActive] = useState(tabs[0]);
  return (
    <div className="mt-14 rounded-3xl bg-linear-to-br from-[#f7cc9f] via-[#efb7b5] to-[#a5abe6] px-3 py-12 text-[#302a38] md:px-16 md:py-24">
      <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-white/50 bg-[#fff6ec]/85 p-2 shadow-xl">
        <div className="flex items-center gap-2" role="group" aria-label="Try pinned tabs">
          <div className="flex shrink-0 gap-1 rounded-xl bg-black/5 p-1">
            {pins.map((name, i) => <button key={name} aria-label={name + ", pinned"} title={name} aria-pressed={active === name}
              onClick={() => setActive(name)} className="grid size-8 cursor-pointer place-items-center rounded-lg hover:bg-white/60 aria-pressed:bg-white md:size-10">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={["#b74732", "#295bc1", "#287858"][i]} strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d={paths[i]} /></svg>
            </button>)}
          </div>
          <div className="flex min-w-0 gap-1 overflow-x-auto [scrollbar-width:thin]">
            {tabs.map(name => <button key={name} aria-pressed={active === name} onClick={event => {
              setActive(name);
              event.currentTarget.scrollIntoView({block:"nearest", inline:"nearest"});
            }} className="h-10 shrink-0 cursor-pointer rounded-lg px-4 text-sm hover:bg-white/60 aria-pressed:bg-white">{name}</button>)}
          </div>
        </div>
        <div className="mt-2 grid min-h-44 place-content-center rounded-xl bg-white/90 px-3 text-center md:min-h-64">
          <p className="font-serif text-5xl" aria-live="polite">{active}</p>
          <p className="mt-3 text-sm opacity-70">Try another tab. Your three pins stay in place.</p>
        </div>
      </div>
    </div>
  );
}
