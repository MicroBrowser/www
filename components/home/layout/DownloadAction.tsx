import type { ReactNode } from "react";

export const windowsInstaller = "https://github.com/MicroBrowser/Micro/releases/latest/download/Micro-Windows-x64-setup.exe";

export default function DownloadAction({ className, children, compact }: {
  className: string;
  children?: ReactNode;
  compact?: boolean;
}) {
  return (
    <a href={windowsInstaller} className={className} aria-label="Download for Windows" title="Download Micro for Windows x64 (.exe)">
      {children ?? (<svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v12m-5-5 5 5 5-5M4 15v3a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-3"/>
      </svg>)}
      <span>{compact ? "Download" : "Download for Windows"}</span>
    </a>
  );
}
