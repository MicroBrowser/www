import Gallery from "./Gallery";
import FeatureDemo from "./FeatureDemo";
import Link from "next/link";
import Image from "next/image";

const features = [
  ["split-view", "Compare without switching", "Keep the itinerary beside the guide. Drag the divider to give either page more room.", "split", "Ctrl+Shift+S"],
  ["tabs", "Leave work open for Monday", "Switch to Weekend. Your work tabs stay together, exactly where you left them.", "spaces"],
  ["tabs", "Keep essentials in reach", "Pin your train times so they stay put while you work through the rest of the trip.", "tabs"],
  ["pets", "Meet your desk companion", "Pick a pet and tap to play. In Micro, your companion can roam the desktop, even offline.", "pets"],
  ["tabs", "Clear the clutter", "Fold a whole project into one row. Open a folder below to bring its pages back.", "folders"],
  ["privacy", "Read with fewer distractions", "Block known ad and tracker requests and make exceptions for sites you trust.", "setting-ads"],
  ["performance", "Give idle tabs a break", "Let idle pages sleep while your music keeps playing. Pick a delay and keep essential sites awake.", "performance"],
  ["appearance", "Make a new tab yours", "Choose a theme and font, then personalize new tabs with your own wallpaper, clock and greeting.", "setting-new", "Ctrl+,"],
] as const;

function Folders() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-[2cqw] bg-gradient-to-br from-indigo-200 to-rose-100 px-[9%] text-[3.6cqw] text-zinc-900 [html:not([data-theme=light])_&]:from-[#252945] [html:not([data-theme=light])_&]:to-[#413854] [html:not([data-theme=light])_&]:text-white">
      {[
        ["Web development", "#8975ed", "mdn", "MDN · CSS Grid", "github", "GitHub CLI manual"],
        ["Film project", "#ee935f", "vimeo", "Lighting a short film", "notion", "Weekend shot list"],
      ].map(([title, color, first, one, second, two], i) => (
        <details key={title} name="folders" open={!i} className="group/folder">
          <summary className="flex cursor-pointer list-none items-center gap-[3cqw] rounded-[2cqw] bg-white/25 px-[3cqw] py-[1.4cqw] font-medium">
            <svg viewBox="0 0 24 24" className="size-[4.6cqw]" fill={color} aria-hidden="true"><path d="M2 6a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z"/></svg>
            {title}<span className="ml-auto rotate-0 group-open/folder:rotate-90" aria-hidden="true">›</span>
          </summary>
          {[[first, one],[second, two]].map(([icon, text]) => (
            <div key={text} className="ml-[5cqw] flex items-center gap-[3cqw] border-l-2 py-[1.5cqw] pl-[5cqw]" style={{borderColor:color}}>
              <Image src={"/demo/icons/"+icon+".png"} alt="" width={20} height={20} unoptimized className="size-[4cqw]"/>{text}
            </div>
          ))}
        </details>
      ))}
    </div>
  );
}

export default function FeatureGrid() {
  return (
    <section id="features" className="mx-auto w-full max-w-[var(--site-width)] px-4 pb-16 md:px-8 xl:px-14">
      <h2 className="h2-display text-center text-balance">Try Micro before you install it</h2>
      <p className="mx-auto mt-5 max-w-[54ch] text-center text-lg leading-7 text-ink/70">Resize two pages, switch projects or give a browser pet a little attention. Try it all right here.</p>
      <Gallery>
        {features.map(([slug, title, text, image, shortcut]) => (
          <article key={title} className="group relative flex w-[min(88vw,460px)] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border bg-card transition-colors hover:border-accent/50">
            <div className="flex-1 p-6 lg:p-8">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-2xl tracking-tight group-hover:text-accent"><Link href={"/docs/" + slug} className="hover:underline">{title}</Link></h3>
                {shortcut && <kbd className="shrink-0 rounded-lg border px-2.5 py-1 font-mono text-xs text-ink/65">{shortcut}</kbd>}
              </div>
              <p className="p2-body mt-2 max-w-[48ch] text-ink/70">{text}</p>
            </div>
            <div className="mx-4 overflow-hidden rounded-t-xl shadow-xl ring-1 ring-ink/10 lg:mx-7">
              <div className={"relative aspect-[1.82] [container-type:inline-size]" + (image === "folders" ? " z-20" : "")}>
                {image === "split" || image === "spaces" || image === "tabs" || image === "pets"
                  ? <FeatureDemo name={image} /> : image === "folders" ? <Folders /> : ["dark","light"].map(theme => (
                  <Image key={theme} src={(image === "performance" ? "/previews/" : "/demo/") + image + "-" + theme + ".webp"} alt={title + " in MicroBrowser"}
                    fill unoptimized className={"object-cover object-top preview-" + theme} />
                ))}
              </div>
            </div>
          </article>
        ))}
      </Gallery>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t pt-8"><p className="max-w-[48ch] text-ink/75">Take notes beside a page, plan tasks and set aside time to focus. See what else Micro can do.</p><Link href="/features" className="inline-flex w-full items-center justify-center gap-4 rounded-full sm:w-auto bg-ink px-7 py-3 font-medium text-background hover:opacity-80">Explore all features <span aria-hidden="true">→</span></Link></div>
    </section>
  );
}
