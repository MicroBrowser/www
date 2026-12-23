import Link from "next/link";

const products = ["Micro", "Chrome", "Edge", "Firefox"];
const chrome = "https://support.google.com/chrome/answer/";
const edge = "https://explore.microsoft.com/en-us/edge/features/";
const firefox = "https://support.mozilla.org/en-US/kb/";
const rows = [
  ["Tab layout", ["Top or side", "/docs/tabs"], ["Vertical tabs", chrome+"2391819"], ["Vertical tabs", edge+"vertical-tabs"], ["Sidebar tabs", firefox+"use-sidebar-access-tools-and-vertical-tabs"]],
  ["Two pages at once", ["Side by side or stacked", "/docs/split-view"], ["Split view", chrome+"16971124"], ["Split screen", edge+"split-screen"], ["Split View", firefox+"split-view-firefox"]],
  ["Inactive tabs", ["Timed sleep", "/docs/performance"], ["Memory Saver", chrome+"12929150"], ["Sleeping tabs", edge+"sleeping-tabs"], ["Unload tabs", firefox+"unload-tabs-reduce-memory-usage-firefox"]],
  ["Floating video", ["Auto or shortcut", "/docs/page-tools"], ["Google Meet¹", "https://support.google.com/meet/answer/13665919"], ["Media controls", edge+"media-control-center"], ["Picture-in-Picture", firefox+"turn-picture-picture-mode"]],
] as const;

// Windows native-window run, 2026-12-22. Keep individual runs in launch order.
const metrics = [
  {label:"Local page load", unit:"ms", values:[174.4,168.6,158.8]},
  {label:"Peak working set", unit:"MiB", values:[491.42,494.22,491.49]},
  {label:"Average CPU", unit:"%", values:[65.79,66.28,60.48]},
];

const cards = [
  ["Separate sign-ins", "Keep your work account and personal inbox in different local profiles, each with its own tabs and history.", "/docs/profiles"],
  ["Notes beside the page", "Press Ctrl+Shift+E to write in Markdown while the source stays in view.", "/docs/notes"],
  ["Take your work along", "Pick which profiles and data to move to another PC in a password-protected backup.", "/docs/backup"],
  ["A say in what loads", "Choose whether to block ads and trackers. Make a site exception when a page needs it.", "/docs/privacy"],
];

export default function BenchmarksSection() {
  return (
    <section className="mx-auto my-24 max-w-[1240px] scroll-mt-24 px-5 text-ink" id="benchmarks">
      <p className="text-sm text-ink/65">Compare browsers</p>
      <h2 className="mt-3 text-4xl tracking-[-.045em] md:text-5xl">Four ways to work on Windows</h2>
      <p className="mt-4 text-base text-ink/70">Follow any feature to its browser’s guide. Availability can vary by version and website.</p>
      <div className="mt-9 overflow-x-auto rounded-2xl border" tabIndex={0} role="region" aria-label="Browser feature comparison">
        <table className="w-full min-w-[830px] table-fixed text-left text-sm [&_th:first-child]:sticky [&_th:first-child]:left-0 [&_th:first-child]:bg-background">
          <thead><tr>{["Feature",...products].map((name,i)=><th key={name} scope="col" className={"p-5 font-semibold "+(i===1?"bg-accent/10":"")}>{name}</th>)}</tr></thead>
          <tbody>{rows.map(([name,...cells])=><tr key={name} className="border-t even:bg-ink/[.025]">
            <th scope="row" className="p-5 font-medium">{name}</th>
            {cells.map(([value,url],i)=><td key={url} className={"p-5 "+(i===0?"bg-accent/10 font-medium":"text-ink/75")}>
              <a className="underline decoration-ink/20 underline-offset-4 hover:text-accent" href={url}>{value}</a>
            </td>)}
          </tr>)}</tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-ink/65">¹ Google Meet is one documented example of picture-in-picture in Chrome.</p>
      <div className="mt-16 rounded-[28px] bg-[url(/demo/fjord.jpg)] bg-cover bg-center p-4 text-white md:p-10">
        <div className="rounded-2xl bg-black/90 p-6 md:p-8">
          <h2 className="text-3xl tracking-tight">Micro on one Windows PC</h2>
          <p className="mt-2 text-sm leading-relaxed text-white/70">Three runs of the same local page in Micro 0.1.0. These measurements cover Micro only.</p>
          <div className="my-8 grid gap-8 lg:grid-cols-3">
            {metrics.map(({label,unit,values})=><div key={label}>
              <h3 className="text-sm font-medium">{label}</h3>
              <p className="my-3 text-3xl tabular-nums">{[...values].sort((a,b)=>a-b)[1]} {unit} <span className="text-xs text-white/65">median</span></p>
              {values.map((value,i)=><div key={i} className="mt-3 flex items-center gap-3 text-xs tabular-nums">
                Run {i+1}<div className="h-1.5 flex-1 rounded-full bg-white/15"><div className="h-full rounded-full bg-white/80" style={{width:value/Math.max(...values)*100+"%"}} /></div>{value} {unit}
              </div>)}
            </div>)}
          </div>
          <details id="method" className="border-t border-white/20 pt-4 text-sm leading-relaxed">
            <summary className="cursor-pointer font-medium">How we measured</summary>
            <p className="mt-3 max-w-3xl text-white/75">December 22, 2026 · Windows 11 · 12 logical processors · 7.68 GiB RAM. After one warmup, we launched Micro three times in a native window. The local page ran 12 million arithmetic iterations and created 2,500 DOM nodes. Load time measures page navigation, excluding browser startup.</p>
            <p className="mt-3 max-w-3xl text-white/75">We sampled processes every 200 ms. CPU is relative to one logical core. The summed working sets can count shared memory more than once. Each chart starts at zero and scales to its highest run. Live sites, idle memory and other browsers were outside this test.</p>
          </details>
        </div>
      </div>
      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(([title,body,url])=><Link key={title} href={url} className="rounded-2xl border bg-card p-6 hover:border-accent/50">
          <h3 className="font-medium">{title} ↗</h3><p className="mt-3 text-sm leading-relaxed text-ink/70">{body}</p>
        </Link>)}
      </div>
    </section>
  );
}
