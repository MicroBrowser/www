import Image from "next/image";

const marks: Record<string, string> = {
  Micro: "/icon-512.png",
  Chrome: "/browser-logos/chrome.png",
  Edge: "/browser-logos/edge.svg",
  Firefox: "/browser-logos/firefox.png",
  Brave: "/browser-logos/brave-mark.svg",
  Zen: "/browser-logos/zen.png",
  Helium: "/browser-logos/helium.png",
};

export default function BrowserLabel({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center gap-2 align-middle whitespace-nowrap">
      {marks[name] && <Image src={marks[name]} width={20} height={20} className="size-5 shrink-0 object-contain" alt="" unoptimized />}
      {name}
    </span>
  );
}
