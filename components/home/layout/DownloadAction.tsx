import type { ReactNode } from "react";

export default function DownloadAction({ className, children, compact }: {
  className: string;
  children?: ReactNode;
  compact?: boolean;
}) {
  return (
    <a href="https://github.com/MicroBrowser/Micro/releases" className={className} title="View Windows releases on GitHub">
      {children ?? (compact ? <svg aria-hidden="true" className="mr-2 size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v12m-5-5 5 5 5-5M4 15v3a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-3"/>
      </svg> : <svg aria-hidden="true" viewBox="0 0 21 21" fill="currentColor" className="size-4 shrink-0">
        <path d="M0 0h10v10H0zM11 0h10v10H11zM0 11h10v10H0zM11 11h10v10H11z" />
      </svg>)}
      <span>{compact ? "Download" : "Download for Windows"}</span>
    </a>
  );
}
