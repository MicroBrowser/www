"use client";

import { useId, type ReactNode } from "react";

export default function DownloadAction({ className, children, compact, showOptions }: {
  className: string;
  children?: ReactNode;
  compact?: boolean;
  showOptions?: boolean;
}) {
  const id = useId();
  return (
    <>
      <button type="button" popoverTarget={id} className={className}>
        {children ?? (compact ? <svg aria-hidden="true" className="mr-2 size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v12m-5-5 5 5 5-5M4 15v3a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-3"/>
        </svg> : <svg aria-hidden="true" viewBox="0 0 21 21" fill="currentColor" className="size-4 shrink-0">
          <path d="M0 0h10v10H0zM11 0h10v10H11zM0 11h10v10H0zM11 11h10v10H11z" />
        </svg>)}
        <span>{compact ? "Download" : "Download for Windows"}</span>
        {(showOptions || compact) && (
          <span aria-hidden="true" className={compact ? "ml-1 max-[420px]:hidden" : "ml-1 grid h-6 w-[41px] shrink-0 place-items-center border-l border-current/20"}>
            <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m4 6 4 4 4-4" />
            </svg>
          </span>
        )}
      </button>
      <div id={id} popover="auto" aria-label="Micro for Windows" role="group"
        className="download-options rounded-2xl border bg-card p-2 text-left text-sm text-ink shadow-xl">
        <p className="px-3 pt-2 font-semibold">Micro for Windows</p>
        <p className="px-3 pt-1 pb-3 text-ink/70">The installer is still in development.</p>
        <a className="block rounded-xl px-3 py-2 hover:bg-ink/5" href="https://github.com/MicroBrowser/Micro/releases">Check releases</a>
        <a className="block rounded-xl px-3 py-2 hover:bg-ink/5" href="https://github.com/MicroBrowser/Micro/archive/refs/heads/main.zip">Download source (.zip)</a>
        <a className="block rounded-xl px-3 py-2 hover:bg-ink/5" href="https://github.com/MicroBrowser/Micro#run-from-source">Build instructions</a>
      </div>
    </>
  );
}
