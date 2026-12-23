import Link from "next/link";
import HowItWorksScrollState from "./HowItWorksScrollState";
import { BrowserPreview } from "./BrowserPreview";

const steps = [
  ["tabs", "Switch contexts without closing a tab", "Move from your workday to a weekend project in one click. Each space keeps its own tabs and pins, so Monday’s research is right where you left it."],
  ["split-view", "Compare two pages without switching", "Read a source beside your draft or compare two products in one window. Drag the divider to give either page more room."],
  ["performance", "Keep your tabs. Let idle pages sleep.", "Choose how long Micro waits before putting idle tabs to sleep. Music, edited forms and both sides of a split stay awake."],
] as const;

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="mx-auto mt-10 mb-20 max-w-[1240px] px-5 md:mt-14 md:mb-32">
      <HowItWorksScrollState />
      <h2 id="features" className="h2-display text-center">Make room for what you’re doing.</h2>
      <div className="mt-12 grid gap-10 lg:mt-20 lg:grid-cols-[1fr_2fr]">
        <ol className="sticky top-[17vh] hidden flex-col gap-6 self-start lg:flex">
          {steps.map(([slug,title,detail], i) => (
            <li key={slug} className={"border-l-2 pl-6 transition-colors duration-300 " + (i ? "border-transparent" : "border-ink")}>
              <span className={"block font-mono text-[11px] tracking-widest " + (i ? "text-ink/25" : "text-ink/50")}>0{i+1}</span>
              <h3 className={"h3-serif mt-1.5 transition-colors duration-300 " + (i ? "text-ink/30" : "text-ink/85")}><a href={"#preview-" + slug}>{title}</a></h3>
              <div className={"grid transition-[grid-template-rows,opacity] duration-500 motion-reduce:transition-none " + (i ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100")}>
                <p className="p2-body overflow-hidden pt-2.5 text-ink/70">{detail}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="space-y-16 lg:space-y-28">
          {steps.map(([slug,title,detail], i) => (
            <div id={"preview-" + slug} data-index={i} key={slug} className="scroll-mt-[12vh] lg:min-h-[60vh]">
              <div className="mb-7 lg:hidden">
                <span className="caption text-ink/50">0{i+1}</span>
                <h3 className="h3-serif mt-2">{title}</h3>
                <p className="p2-body mt-3 text-ink/65">{detail}</p>
              </div>
              <div className="overflow-hidden rounded-xl shadow-xl ring-1 ring-ink/10 sm:rounded-2xl">
                <BrowserPreview name={slug} sizes="(min-width: 1240px) 774px, (min-width: 1024px) 63vw, calc(100vw - 40px)" />
              </div>
              <Link className="mt-6 inline-block text-sm text-accent hover:underline" href={"/docs/"+slug}>Explore {["tabs and spaces","split view","tab sleep"][i]} →</Link>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-8 text-center"><Link className="inline-block rounded-full bg-ink px-6 py-3 text-base text-background" href="/features">Explore all features</Link></div>
    </section>
  );
}
