import Image from "next/image";

const products = ["Micro", "Chrome", "Edge", "Firefox", "Brave"];
const logos = ["/icon-512.png","/shared/chrome.png","/browser-logos/edge.svg","/shared/firefox.png","/browser-logos/brave-mark.svg"];
const chrome = "https://support.google.com/chrome/answer/";
const edge = "https://explore.microsoft.com/en-us/edge/features/";
const firefox = "https://support.mozilla.org/en-US/kb/";
const rows = [
  ["Tab layout", ["Vertical or horizontal", "/docs/tabs"], ["Vertical or horizontal", chrome+"2391819"], ["Vertical tabs", edge+"vertical-tabs"], ["Vertical tabs", firefox+"use-sidebar-access-tools-and-vertical-tabs"], ["Vertical tabs","https://brave.com/blog/vertical-tabs/"]],
  ["Two pages at once", ["Side by side or stacked", "/docs/split-view"], ["Split view", chrome+"16971124"], ["Split screen", edge+"split-screen"], ["Split View", firefox+"split-view-firefox"], ["Split view","https://brave.com/whats-new/split-view-drag-and-drop/"]],
  ["Inactive tabs", ["Timed sleep", "/docs/performance"], ["Memory Saver", chrome+"12929150"], ["Sleeping tabs", edge+"sleeping-tabs"], ["Unload tabs", firefox+"unload-tabs-reduce-memory-usage-firefox"], ["Unverified",""]],
  ["Floating video", ["Auto or shortcut", "/docs/page-tools"], ["Google Meet¹", "https://support.google.com/meet/answer/13665919"], ["Media controls", edge+"media-control-center"], ["Picture-in-Picture", firefox+"turn-picture-picture-mode"], ["Unverified",""]],
] as const;

// Recorded launches in order. Columns are navigation ms, peak MiB and mean CPU %.
const samples = [[[186.2, 530.71, 50.06], [197.4, 544.63, 66.2], [169.5, 539.0, 61.97]], [[262.2, 461.82, 68.02], [245.3, 451.41, 67.92], [235.1, 470.32, 64.82]]];
const metrics = ["Local page load", "Peak memory", "Average CPU"];
const units = ["ms","MiB","%"];
const tested = [0,4];
function logo(index: number) {
  return <span className="inline-flex items-center gap-2">
    <Image unoptimized src={logos[index]} width={22} height={22} alt="" className="size-5 object-contain" />{products[index]}
  </span>;
}

export default function BenchmarksSection() {
  return (
    <section className="mx-auto my-24 max-w-[1240px] scroll-mt-24 px-5 text-ink" id="benchmarks">
      <p className="text-sm text-ink/65">Compare browsers</p>
      <h2 className="mt-3 text-4xl tracking-[-.045em] md:text-5xl">How Micro compares on Windows</h2>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink/75">Micro loaded our local test page 59 ms faster than Brave. Brave used 77 MiB less peak memory. Both numbers are differences between medians on the same PC.</p>
      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {metrics.map((name,m)=>{
          const values=samples.map(runs=>runs.map(run=>run[m]).sort((a,b)=>a-b)[1]);
          return <div key={name} className="rounded-2xl border bg-card p-6">
            <h3 className="mb-5 font-medium">{name}</h3>
            {values.map((value,i)=><div key={i} className="mt-4 grid grid-cols-[5rem_1fr_auto] items-center gap-3 text-sm tabular-nums">
              {logo(tested[i])}
              <div className="h-2 rounded-full bg-ink/10"><div className={"h-full rounded-full "+(i?"bg-ink/60":"bg-accent")} style={{width:value/Math.max(...values)*100+"%"}} /></div>
              {value} {units[m]}
            </div>)}
          </div>;
        })}
      </div>
      <p className="mt-4 text-sm text-ink/70">Lower is better for this workload. Chrome and Firefox were unavailable. Edge did not complete the test.</p>
      <details id="method" className="my-6 border-y py-5 text-sm leading-relaxed [&_a]:underline">
        <summary className="cursor-pointer font-medium">Method, individual runs and vendor reports</summary>
        <div className="mt-4 max-w-3xl space-y-4 text-ink/75">
          <p>Windows 11, 12 logical processors, 7.68 GiB RAM. We alternated fresh profiles in native windows for a Micro 0.1.0 development release fixture and Brave 159.1.101.68. Each browser had one excluded warmup and three measured launches. The fixture restores the local page as a tab. Brave opens it from the command line.</p>
          <p>The page ran 12 million arithmetic iterations and created 2,500 DOM nodes. Navigation time excludes browser startup. We sampled each process family every 200 ms through 5.4 seconds after the page reported results. Summed working sets can double-count shared memory. CPU is relative to one logical core. Each chart starts at zero and scales to its larger median. This is a small synthetic test, not a general browsing speed ranking.</p>
          {samples.map((runs,i)=><div key={i}><strong>{products[tested[i]]}</strong>
            {runs.map(([load,ram,cpu],n)=><p key={n}>Run {n+1} · {load} ms · {ram} MiB · {cpu}% CPU</p>)}
          </div>)}
          <p>Vendors measure different things. <a href="https://blog.google/chromium/chrome-achieves-highest-score-ever-on/">Google reported a 22% improvement in Chrome’s Speedometer 3.1 score</a> since August 2024. <a href="https://blogs.windows.com/msedgedev/2022/04/07/sleeping-tabs-edge-100-improvements/">Microsoft reported 85% average memory savings per sleeping tab in Edge 100</a>. Neither measure is comparable to the whole-browser results above.</p>
        </div>
      </details>
      <h3 className="mt-12 text-2xl tracking-tight">Built-in features</h3>
      <p className="mt-2 text-sm text-ink/70">Select a feature for its browser’s documentation. Unverified means we haven’t confirmed desktop support.</p>
      <div className="mt-5 overflow-x-auto rounded-2xl border" tabIndex={0} role="region" aria-label="Browser feature comparison">
        <table className="w-full min-w-[960px] table-fixed text-left text-sm [&_th:first-child]:sticky [&_th:first-child]:left-0 [&_th:first-child]:bg-background">
          <thead><tr><th scope="col" className="p-4">Feature</th>{products.map((name,i)=><th key={name} scope="col" className={"p-4 font-semibold "+(i===0?"bg-accent/10":"")}>{logo(i)}</th>)}</tr></thead>
          <tbody>{rows.map(([name,...cells])=><tr key={name} className="border-t even:bg-ink/[.025]">
            <th scope="row" className="p-4 font-medium">{name}</th>
            {cells.map(([value,url],i)=><td key={i} className={"p-4 "+(i===0?"bg-accent/10 font-medium":"text-ink/75")}>
              {url ? <a className="underline decoration-ink/20 underline-offset-4 hover:text-accent" href={url}>{value}</a> : value}
            </td>)}
          </tr>)}</tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-ink/65">¹ Google Meet is one documented example of picture-in-picture in Chrome.</p>
    </section>
  );
}
