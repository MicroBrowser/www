"use client";

import { useState } from "react";

const pages = ["Trail guide", "Packing list", "Cabin options", "Train times", "Weekend map"];
export default function Highlights({video}: {video:boolean}) {
  const [awake, setAwake] = useState(0);
  const [floating, setFloating] = useState(true);
  return (
          <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[28px] bg-cover bg-center text-white [container-type:inline-size]"
            style={{backgroundImage:"url(/demo/"+(video ? "cedars":"fjord")+".jpg)"}}>
            {!video ? <div className="w-[84%]">
              <div className="grid grid-cols-[42%_1fr] rounded-[3cqw] bg-neutral-950 p-[2cqw] text-[3cqw] shadow-xl">
                <div className="space-y-[1cqw] py-[1cqw] pr-[2cqw]">
                  {pages.map((name,n)=><button key={name} aria-pressed={awake===n} onClick={()=>setAwake(n)}
                    className="flex w-full cursor-pointer items-center justify-between rounded-[1cqw] px-[1cqw] py-[1.5cqw] text-left text-white/60 hover:text-white aria-pressed:bg-white/15 aria-pressed:text-white">
                    {name}{n!==awake && <small>Zz</small>}
                  </button>)}
                </div>
                <div className="rounded-[2cqw] bg-neutral-900 px-[3cqw] py-[5cqw]">
                  <div aria-live="polite" className="font-serif text-[5cqw]">{pages[awake]}</div>
                  <div className="mt-[3cqw] h-[16cqw] bg-[repeating-linear-gradient(#ffffff24_0_1cqw,transparent_1cqw_3cqw)]" />
                </div>
              </div>
              <p className="mx-auto mt-[3cqw] w-fit rounded-full bg-black/90 px-4 py-2 text-[max(11px,2.6cqw)]">4 asleep · Select a tab to wake it</p>
            </div> : <>
              <div className="absolute left-[8%] top-[12%] h-[65%] w-[72%] rounded-[3cqw] bg-neutral-950 p-[4cqw] shadow-xl">
                <div className="font-serif text-[5cqw]">{floating ? "Photography notes" : "The golden hour"}</div>
                {floating && <p className="mt-[3cqw] max-w-[32cqw] text-[3cqw] text-white/70">Find a ridge facing west. Set up before sunset.</p>}
              </div>
              <button aria-label="Float video preview" aria-pressed={floating} onClick={()=>setFloating(!floating)}
                className={"absolute aspect-video cursor-pointer rounded-[2cqw] bg-[url(/demo/dunes.jpg)] bg-cover shadow-2xl ring-1 ring-white/25 motion-safe:transition-transform "+(floating ? "bottom-[12%] right-[6%] w-[51%]" : "left-[12%] top-[29%] w-[61%]")}>
                <span className="absolute bottom-2 left-2 rounded-full bg-black/85 px-3 py-1 text-[max(11px,2.5cqw)]">{floating ? "Back to tab ↖" : "Float video ↗"}</span>
              </button>
            </>}
          </div>
  );
}
