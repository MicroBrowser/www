import Image from "next/image";

const screenshots = {
  "new-tab": {
    path: "/previews/new-tab", width: 2564, height: 1602,
    alt: "MicroBrowser on Windows with the Work sidebar beside a mountain sunrise on the new tab page",
  },
  search: {
    path: "/previews/search", width: 2564, height: 1602,
    alt: "Searching for CSS in Micro shows matches from bookmarks, open tabs and history",
  },
  tabs: {
    path: "/demo/pins", width: 1562, height: 860,
    alt: "Micro’s Work, Hobbies and Personal spaces, each with its own pinned sites and tabs",
  },
  "split-view": {
    path: "/demo/split", width: 1548, height: 968,
    alt: "Y Combinator and Things open side by side in Micro’s split view",
  },
  performance: {
    path: "/previews/performance", width: 2560, height: 1600,
    alt: "Micro’s Performance settings with a 30-minute sleep timer and Balanced selected",
  },
};

type PreviewProps = { name?: keyof typeof screenshots; sizes: string; priority?: boolean };

export function BrowserPreview({ name = "new-tab", sizes, priority = false }: PreviewProps) {
  const { path, width, height, alt } = screenshots[name];
  // Native lazy loading skips the display:none variant. Prioritize the visible hero.
  return (["dark", "light"] as const).map(theme => (
    <Image key={theme} src={`${path}-${theme}.webp`} alt={alt}
      width={width} height={height} sizes={sizes} loading="lazy"
      fetchPriority={priority ? "high" : "auto"}
      className={"w-full h-auto preview-" + theme} />
  ));
}
