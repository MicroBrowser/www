import { SpaceDemo } from "./BrowserDemo";
import Image from "next/image";

const captions = {
  "new-tab": "MicroBrowser for Windows with the Work sidebar beside a mountain sunrise on the new tab page",
  search: "Searching for CSS in Micro shows matches from bookmarks, open tabs and history",
  performance: "Micro’s Performance settings with a 30-minute sleep timer and Balanced selected",
};

type Preview = keyof typeof captions;

type PreviewProps = { name?: Preview; sizes?: string; priority?: boolean };

export function BrowserPreview({ name = "new-tab", sizes, priority = false }: PreviewProps) {
  return (["dark", "light"] as const).map(theme => (
    <Image key={theme} sizes={sizes} unoptimized={!sizes} src={"/previews/" + name + "-" + theme + ".webp"}
      alt={captions[name]} width={2560} height={1600}
      loading={priority && theme === "dark" ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      className={"w-full h-auto preview-" + theme} />
  ));
}

export function SpacesPreview() {
  return (
    <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 py-6 sm:overflow-visible sm:px-0 sm:pt-10">
      {[0, 1, 2].map(name => (
        <div key={name} className="w-[min(72vw,254px)] shrink-0 snap-center overflow-hidden rounded-2xl shadow-xl ring-1 ring-ink/10 sm:w-0 sm:flex-1 sm:even:-translate-y-9">
          <SpaceDemo index={name} />
        </div>
      ))}
    </div>
  );
}
