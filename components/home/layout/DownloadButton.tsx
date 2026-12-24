import DownloadAction from "./DownloadAction";

export default function DownloadButton({ className, showOptions }: { className: string; showOptions?: boolean }) {
  return (
    <DownloadAction className={className} showOptions={showOptions} />
  );
}
