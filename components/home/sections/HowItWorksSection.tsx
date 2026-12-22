import Link from "next/link";
import BrowserDemo from "./BrowserDemo";
import HowItWorksScrollState from "./HowItWorksScrollState";
import { BrowserPreview, SpacesPreview } from "./BrowserPreview";

const steps = [
  ["tabs", "Switch contexts without closing a tab", "Move from your workday to a weekend project in one click. Each space keeps its own tabs and pins, so Monday’s research is right where you left it."],
  ["search", "Find a page from any tab", "Press Ctrl+L in Micro to search over the page you’re reading. Jump to an open tab, revisit a page from history or open a bookmark. Try typing Harvard in the preview."],
  ["performance", "Keep your tabs. Let idle pages sleep.", "Micro’s built-in tab suspender puts idle pages to sleep to free up memory. Choose how long it waits and which sites always stay awake."]
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="mx-auto mt-10 mb-20 max-w-[1240px] px-5 md:mt-14 md:mb-32">
      <HowItWorksScrollState />
      <h2 className="h2-display text-center">Make room for what you’re doing.</h2>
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
              <div className="[container-type:inline-size]">
                {slug === "tabs" ? <SpacesPreview /> : slug === "search" ? <div className="relative aspect-[1.6] overflow-hidden rounded-[2cqw] shadow-xl ring-1 ring-ink/10"><BrowserDemo searchPreview /></div> : <div className="aspect-[1.6] overflow-hidden rounded-[2cqw] shadow-xl ring-1 ring-black/10"><BrowserPreview name="performance" sizes="(min-width:1024px) 780px, 95vw" /></div>}
              </div>
              <Link className="mt-6 inline-block text-sm text-accent hover:underline" href={"/docs/"+slug}>Explore {["tabs and spaces","search","tab sleep"][i]} →</Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
