import Image from "next/image";

const screenshots = {
  "new-tab": {
    path: "/previews/new-tab", width: 2564, height: 1602,
    alt: "MicroBrowser on Windows with the Work sidebar beside sunset clouds on the new tab page",
  },
  search: {
    path: "/previews/search", width: 2564, height: 1602,
    alt: "Micro’s tab search with a match for Split view",
  },
  "split-view": {
    path: "/demo/split", width: 1548, height: 968,
    alt: "Micro Docs and Valley Guide open side by side in Micro’s split view",
  },
  performance: {
    path: "/previews/performance", width: 2560, height: 1600,
    alt: "Micro’s Performance settings with a 30-minute sleep timer and Balanced selected",
  },
};

type PreviewProps = { name?: keyof typeof screenshots; sizes: string; priority?: boolean };

export function BrowserPreview({ name = "new-tab", sizes, priority = false }: PreviewProps) {
  const { path, width, height, alt } = screenshots[name];
  return (
    <Image src={`${path}-dark.webp`} alt={alt}
      width={width} height={height} sizes={sizes} loading="lazy"
      fetchPriority={priority ? "high" : "auto"}
      className="w-full h-auto" />
  );
}
