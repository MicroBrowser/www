import { guides, guideUrl } from "@/content/guides";
import shortcuts from "@/content/shortcuts.json";
import GuideNav from "./GuideNav";

export default function GuideSidebar({ current }: { current: string; }) {
  const items = guides.map(({ slug, group, title, intro, sections }) => ({
    slug, group, title, href: guideUrl(slug),
    keywords: [intro, ...sections.flat(), ...(slug === "shortcuts" ? shortcuts.flat() : [])].join(" ").toLowerCase()
  }));
  return (
    <aside className="guide-sidebar text-sm">
      <nav aria-label="Documentation" className="flex min-h-0 flex-1 flex-col">
        <GuideNav key={current} items={items} current={current} />
      </nav>
    </aside>
  );
}
