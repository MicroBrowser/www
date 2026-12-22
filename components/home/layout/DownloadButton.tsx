import DownloadAction from "./DownloadAction";

export default function DownloadButton({ className, showOptions }: { className: string; showOptions?: boolean }) {
  return (
    <DownloadAction className={className} showOptions={showOptions}>
      <svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M3 3.3 16 2a1.4 1.4 0 0 1 1.5 1.4v13.2A1.4 1.4 0 0 1 16 18L3 16.7a1.4 1.4 0 0 1-1.2-1.4V4.7A1.4 1.4 0 0 1 3 3.3ZM9 2.7v14.6M2 10h15" />
      </svg>
    </DownloadAction>
  );
}
