import Image from "next/image";

const products = ["Micro", "Chrome", "Edge", "Firefox", "Brave"] as const;
const logos = ["/icon-512.png", "/shared/chrome.png", "/browser-logos/edge.svg", "/shared/firefox.png", "/browser-logos/brave-mark.svg"];
const repo = "https://github.com/MicroBrowser/Micro";
const chrome = "https://support.google.com/chrome/answer/";
const edge = "https://support.microsoft.com/en-us/edge/";
const firefox = "https://support.mozilla.org/en-US/kb/";
const diagnostics = "https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/data-privacy";

type Reading = number | null;
type Measurements = [Reading, Reading, Reading, Reading, Reading];
// Only populate a row with matched Windows runs from the same device.
const measurements: { title: string; unit: string; values: Measurements }[] = [
  { title: "Memory at rest", unit: "MiB", values: [null, null, null, null, null] },
  { title: "Processes at rest", unit: "", values: [null, null, null, null, null] },
  { title: "The app on disk", unit: "MiB", values: [null, null, null, null, null] },
];

type Cell = string | [string, string];
const rows: [string, Cell, Cell, Cell, Cell, Cell][] = [
  ["Engine", ["WebView2", repo], "Blink", "Blink", "Gecko", "Blink"],
  ["Spaces", ["Yes", "/docs/tabs"], ["Tab groups", chrome+"2391819"], ["Workspaces", edge+"getting-started-with-microsoft-edge-workspaces"], ["Tab groups", firefox+"tab-groups"], "Tab groups"],
  ["Blocks ads by default", ["Yes", "/docs/privacy"], ["Intrusive ads", chrome+"7632919"], ["Tracker protection", edge+"learn-about-tracking-prevention-in-microsoft-edge"], ["Tracker protection", firefox+"enhanced-tracking-protection-firefox-desktop"], ["Yes", "https://brave.com/shields/"]],
  ["No account needed", "Yes", "Yes", "Yes", "Yes", "Yes"],
  ["Open source", ["Yes · MPL 2.0", repo+"/blob/main/LICENSE"], "No", "No", ["Yes", "https://github.com/mozilla-firefox/firefox"], ["Yes", "https://github.com/brave/brave-browser"]],
  ["No telemetry by default", ["No", diagnostics], ["No", chrome+"14746339"], ["No", "https://learn.microsoft.com/en-us/deployedge/microsoft-edge-privacy-whitepaper"], ["No", firefox+"technical-and-interaction-data"], ["No · P3A", "https://brave.com/blog/privacy-preserving-product-analytics-p3a/"]],
  ["Two pages at once", ["Side by side or stacked", "/docs/split-view"], ["Side by side", chrome+"16971124"], "Split screen", "Split view", "Split view"],
  ["Inactive tabs", ["Adaptive sleep", "/docs/performance"], ["Memory Saver", chrome+"12929150"], "Sleeping tabs", "Tab unloading", "Memory Saver"],
];

function Product({ index }: { index: number }) {
  return <span className="inline-flex items-center gap-2">
    <Image unoptimized src={logos[index]} width={22} height={22} alt="" className="size-5 object-contain" />{products[index]}
  </span>;
}

function format(value: Reading, unit: string) {
  return value === null ? <span aria-label="Not measured">—</span> : [value, unit].join(" ").trim();
}

export default function BenchmarksSection() {
  const table = [...rows];
  measurements.forEach(({title, values, unit}, i) => {
    const cells: Cell[] = values.map(value => value === null ? "—" : [value, unit].join(" ").trim());
    table.splice(i + 1, 0, [i === 2 ? "Size on disk" : title, cells[0], cells[1], cells[2], cells[3], cells[4]]);
  });
  return (
    <section id="benchmarks" className="mx-auto my-24 max-w-[1240px] scroll-mt-24 px-5 text-ink">
      <h2 data-reveal className="h2-display text-center">How Micro compares on Windows</h2>
      <p data-reveal className="mx-auto my-6 max-w-2xl text-center text-ink/70">Compare desktop browsers with their standard settings. No account is needed for everyday browsing.</p>
      <div data-reveal="fade" className="overflow-x-auto rounded-2xl border" tabIndex={0} role="region" aria-label="Browser feature comparison">
        <table className="w-full min-w-[960px] table-fixed text-left text-sm [&_th:first-child]:sticky [&_th:first-child]:left-0 [&_th:first-child]:bg-background">
          <thead><tr><th scope="col" className="p-4">Windows</th>{products.map((name,i)=><th key={name} scope="col" className={"p-4 font-semibold "+(i===0?"bg-accent/10":"")}><Product index={i} /></th>)}</tr></thead>
          <tbody>{table.map(([name,...cells])=><tr key={name} className="border-t even:bg-ink/[.025]">
            <th scope="row" className="p-4 font-medium">{name}</th>
            {cells.map((cell,i)=><td key={i} className={"p-4 "+(i===0?"bg-accent/10 font-medium":"text-ink/75")}>
              {typeof cell === "string" ? cell : <a className="underline decoration-ink/20 underline-offset-4 hover:text-accent" href={cell[1]}>{cell[0]}</a>}
            </td>)}
          </tr>)}</tbody>
        </table>
      </div>
      <p data-reveal className="mt-4 text-sm leading-relaxed text-ink/70">Micro has no first-party browsing analytics. WebView2 sends required diagnostics to Microsoft. Open source refers to the browser app. Micro uses the separately distributed WebView2 runtime.</p>

      <h3 data-reveal className="mt-16 font-semibold tracking-tight text-4xl">Weighed on the same device</h3>
      <p data-reveal className="mt-3 text-ink/70">Windows only for now. Shorter bars are lighter. A dash means we don’t yet have a matching measurement.</p>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {measurements.map(({title, unit, values}, index) => {
          const max = Math.max(1, ...values.map(n => n ?? 0));
          return <div key={title} data-reveal style={{ "--delay": index * 0.04 + "s" } as React.CSSProperties} className="rounded-2xl border p-5">
            <h4 className="text-lg font-medium">{title}</h4>
            <p className="mb-5 text-sm text-ink/65">{title.endsWith("rest") ? "No sites open" : "Installed size"}</p>
            {values.map((value, i) => <div key={products[i]} className="flex items-center gap-3 py-2 text-sm tabular-nums">
              <span className="w-24"><Product index={i} /></span>
              <div className="h-2 flex-1 rounded-full bg-ink/5">{value !== null && <div className="h-full rounded-full bg-accent" style={{width: value / max * 100 + "%"}} />}</div>
              {format(value, unit)}
            </div>)}
          </div>;
        })}
      </div>
    </section>
  );
}
