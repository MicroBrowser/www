"use client";

import { useRef, type ReactNode } from "react";

export default function DownloadAction({ className, children, compact, showOptions }: {
  className: string;
  children?: ReactNode;
  compact?: boolean;
  showOptions?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()} className={className}>
        {children ?? (compact ? <svg aria-hidden="true" className="mr-2 size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v12m-5-5 5 5 5-5M4 15v3a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-3"/>
        </svg> : <svg aria-hidden="true" viewBox="0 0 21 21" fill="currentColor" className="size-4 shrink-0">
          <path d="M0 0h10v10H0zM11 0h10v10H11zM0 11h10v10H0zM11 11h10v10H11z" />
        </svg>)}
        <span>{compact ? "Download" : "Download for Windows"}</span>
        {showOptions && (
          <span aria-hidden="true" className="ml-1 grid h-6 w-[41px] shrink-0 place-items-center border-l border-current/20">
            <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m4 6 4 4 4-4" />
            </svg>
          </span>
        )}
      </button>
      <dialog ref={dialog} aria-label="Download Micro" onClick={event => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }} className="m-auto w-[min(24rem,calc(100%-2rem))] rounded-3xl bg-card text-left text-ink shadow-xl backdrop:bg-black/40">
        <div className="p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold">Micro for Windows</h2>
            <button type="button" aria-label="Close" className="grid size-9 cursor-pointer place-items-center rounded-full text-xl hover:bg-ink/10" onClick={() => dialog.current?.close()}>×</button>
          </div>
          <p className="my-4 text-sm leading-6">The Windows installer is coming soon. You can build Micro from source if you have access to the private repository.</p>
          <a className="flex min-h-11 items-center justify-center rounded-full bg-ink px-4 text-sm font-medium text-background" href="https://github.com/MicroBrowser/Micro/archive/refs/heads/main.zip">Download source (.zip)</a>
          <a className="mt-2 flex min-h-11 items-center justify-center text-sm underline underline-offset-4" href="https://github.com/MicroBrowser/Micro#run-from-source">Build instructions</a>
        </div>
      </dialog>
    </>
  );
}
