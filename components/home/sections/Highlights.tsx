"use client";

import Image from "next/image";
import { useState } from "react";

const pages = ["Trail guide", "Packing list", "Cabin options", "Train times", "Weekend map"];
export default function Highlights({video}: {video:boolean}) {
  const [awake, setAwake] = useState(0);
  if (video) return <FloatingVideo />;
  return (
          <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[28px] bg-cover bg-center text-white [container-type:inline-size]"
            style={{backgroundImage:"url(/sky/sunset.webp)"}}>
            <div className="w-[84%]">
              <div className="grid grid-cols-[42%_1fr] rounded-[3cqw] bg-neutral-950 p-[2cqw] text-[3cqw] shadow-xl">
                <div className="space-y-[1cqw] py-[1cqw] pr-[2cqw]">
                  {pages.map((name,n)=><button key={name} aria-pressed={awake===n} onClick={()=>setAwake(n)}
                    className="flex w-full cursor-pointer items-center justify-between rounded-[1cqw] px-[1cqw] py-[1.5cqw] text-left text-white/60 hover:text-white aria-pressed:bg-white/15 aria-pressed:text-white">
                    {name}{n!==awake && <small>Zz</small>}
                  </button>)}
                </div>
                <div className="rounded-[2cqw] bg-neutral-900 px-[3cqw] py-[5cqw]">
                  <div aria-live="polite" className="font-semibold tracking-tight text-[5cqw]">{pages[awake]}</div>
                  <div className="mt-[3cqw] h-[16cqw] bg-[repeating-linear-gradient(#ffffff24_0_1cqw,transparent_1cqw_3cqw)]" />
                </div>
              </div>
              <p className="mx-auto mt-[3cqw] w-fit rounded-full bg-black/90 px-4 py-2 text-[max(11px,2.6cqw)]">4 asleep · Select a tab to wake it</p>
            </div>
          </div>
  );
}

function FloatingVideo() {
  const [playing, play] = useState(false);
  const [floating, float] = useState(true);
  return (
    <div className="relative overflow-hidden rounded-xl border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b p-3 text-sm">
        <span>Floating video</span>
        <button className="cursor-pointer rounded-full bg-ink px-4 py-2 text-background"
          aria-pressed={floating} onClick={() => float(!floating)}>
          {floating ? "Back to tab" : "Float video"}
        </button>
      </div>
      <div className="relative aspect-[1.6] min-h-[310px] overflow-hidden [container-type:inline-size]">
        <div className="absolute inset-0 bg-[url(/demo/trail.webp)] bg-cover bg-top" role="img" aria-label="Valley Guide in the active tab" />
        <div className={"absolute overflow-hidden bg-black shadow-xl motion-safe:transition-all motion-safe:duration-300 " +
          (floating ? "bottom-3 right-3 min-h-[200px] aspect-video w-[min(94%,max(320px,48%))] rounded-xl" : "bottom-0 right-0 h-full w-full")}>
          {playing ? (
            <iframe title="NASA Dragon Endeavour splashdown on YouTube" className="size-full"
              referrerPolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen
              src="https://www.youtube.com/embed/PLc3_vxTNmM?autoplay=1&mute=1&playsinline=1" />
          ) : (
            <button className="flex size-full cursor-pointer flex-col items-center justify-center gap-3 bg-zinc-950 text-sm text-white" onClick={() => play(true)}>
              <Image src="/demo/icons/youtube.svg" alt="" width={54} height={38} unoptimized />
              Play NASA splashdown on YouTube
            </button>
          )}
        </div>
      </div>
      <a className="block p-3 text-sm underline underline-offset-4" target="_blank" rel="noreferrer" href="https://www.youtube.com/watch?v=PLc3_vxTNmM">Watch on YouTube ↗</a>
    </div>
  );
}
