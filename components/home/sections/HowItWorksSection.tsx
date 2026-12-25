import FeatureIcon from "@/components/icons/FeatureIcon";
import Link from "next/link";
import HowItWorksScrollState from "./HowItWorksScrollState";
import BrowserDemo, { SpacesPreview } from "./BrowserDemo";
import Highlights from "./Highlights";

const steps = [
  ["tabs", "Take a break without losing your place", "Scroll from Work to Travel to Everyday. Each space keeps its own tabs and pins, so you can pick up where you left off."],
  ["search", "Jump straight to an open tab", "Type part of a title or address to find a page. Try searching for Split view, then press Enter to switch tabs."],
  ["performance", "Keep your tabs. Let idle pages sleep.", "Micro can pause idle pages and unload them later to free memory. Music, edited forms and both sides of a split stay awake."],
] as const;

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="mx-auto mb-20 max-w-[1240px] px-5 pt-[clamp(120px,14vw,200px)] md:mb-32">
      <HowItWorksScrollState />
      <h2 data-reveal className="text-[clamp(2rem,1.2rem+2.6vw,3.5rem)] leading-[1.02] font-semibold tracking-[-.045em]">Make room for what you’re doing.</h2>
      <p data-reveal style={{ transitionDelay: "80ms" }} className="mt-3.5 max-w-[34rem] text-[clamp(1.0625rem,.95rem+.35vw,1.25rem)] leading-[1.45] tracking-[-.012em] text-ink/65">Keep projects separate, find an open page and let idle tabs rest.</p>
      <div className="mt-12 grid gap-10 lg:mt-20 lg:grid-cols-[1fr_2fr]">
        <ol data-reveal style={{ transitionDelay: "120ms" }} className="sticky top-[17vh] hidden flex-col gap-6 self-start lg:flex">
          {steps.map(([slug,title,detail], i) => (
            <li key={slug} className={"border-l-2 pl-6 transition-colors duration-300 " + (i ? "border-transparent" : "border-ink")}>
              <span className={"flex items-center gap-2.5 text-xs font-medium tabular-nums transition-colors " + (i ? "text-ink/25" : "text-ink/50")}><FeatureIcon name={slug} size={21} />0{i+1}</span>
              <h3 className={"h3-display mt-1.5 transition-colors duration-300 " + (i ? "text-ink/30" : "text-ink/85")}><a href={"#preview-" + slug}>{title}</a></h3>
              <div className={"grid transition-[grid-template-rows,opacity] duration-500 motion-reduce:transition-none " + (i ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100")}>
                <p className="p2-body overflow-hidden pt-2.5 text-ink/70">{detail}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="space-y-16 lg:space-y-28">
          {steps.map(([slug,title,detail], i) => (
            <div id={"preview-" + slug} data-index={i} key={slug} className="scroll-mt-[12vh] lg:min-h-[60vh]">
              <div data-reveal className="mb-7 lg:hidden">
                <span className="flex items-center gap-2.5 text-xs text-ink/60"><FeatureIcon name={slug} size={21} />0{i+1}</span>
                <h3 className="h3-display mt-2">{title}</h3>
                <p className="p2-body mt-3 text-ink/65">{detail}</p>
              </div>
              <div data-reveal="fade" style={{ transitionDelay: "80ms" }} className={slug === "tabs" ? undefined : "overflow-hidden rounded-xl shadow-xl ring-1 ring-ink/10 sm:rounded-2xl"}>
                {slug === "tabs" ? (
                  <SpacesPreview />
                ) : slug === "search" ? (
                  <div className="aspect-[1.6] [container-type:inline-size]">
                    <BrowserDemo searchPreview />
                  </div>
                ) : <Highlights video={false} />}
              </div>
              <Link className="mt-6 inline-block text-sm text-accent hover:underline" href={"/docs/"+slug}>Explore {["tabs and spaces","search","tab sleep"][i]} →</Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
