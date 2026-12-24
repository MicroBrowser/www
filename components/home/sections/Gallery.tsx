"use client";

import { useRef, type ReactNode } from "react";

export default function Gallery({children}: {children: ReactNode}) {
  const track = useRef<HTMLDivElement>(null);
  function move(direction: number) {
    const el = track.current;
    if (!el || !el.firstElementChild) return;
    const step = el.firstElementChild.clientWidth + parseFloat(getComputedStyle(el).columnGap);
    el.scrollBy({left: direction * step});
  }
  return <>
    <div className="my-5 flex justify-end gap-2">
      {[-1,1].map(n => <button key={n} type="button" aria-label={n < 0 ? "Previous feature" : "Next feature"}
        className="size-10 cursor-pointer rounded-full border bg-card hover:text-accent" onClick={() => move(n)}>
        {n < 0 ? "←" : "→"}
      </button>)}
    </div>
    <div ref={track} className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 motion-safe:scroll-smooth [scrollbar-width:thin]">
      {children}
    </div>
  </>;
}
