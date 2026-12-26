import styles from "./BenchmarksSection.module.css";
import BrowserLabel from "./BrowserLabel";
import { browsers } from "./windowsResults";

const metrics = [
  { key: "startup", title: "Time to first window", unit: "ms" },
  { key: "memory", title: "Idle memory", unit: "MB" },
  { key: "disk", title: "App size on disk", unit: "MB" },
  { key: "processes", title: "Idle processes", unit: "" },
] as const;

function ComparisonCharts() {
  return (
    <div className="mt-9 grid gap-4 md:grid-cols-2">
      {metrics.map(({ key, title, unit }) => {
        const ordered = [...browsers].sort((a, b) => a[key] - b[key]);
        const max = ordered[ordered.length - 1][key];
        return (
          <div key={key} className="rounded-2xl border bg-white/[.02] p-5 sm:p-7">
            <h3 className="mb-5 text-xl font-medium tracking-tight">{title}</h3>
            <ul className="space-y-4">
              {ordered.map(browser => (
                <li key={browser.name} className={"flex items-center gap-3 text-sm tabular-nums " +
                  (browser.name === "Micro" ? "font-semibold text-accent" : "text-ink/80")}>
                  <span className="w-[5.5rem] shrink-0"><BrowserLabel name={browser.name} /></span>
                  <span aria-hidden="true" className="h-2 grow rounded-full bg-white/5">
                    <span className={"block h-full min-w-1 rounded-full " +
                      (browser.name === "Micro" ? "bg-accent" : "bg-white/35")}
                      style={{ width: browser[key] / max * 100 + "%" }} />
                  </span>
                  <span className="w-[5.75rem] shrink-0 text-right">{browser[key]} {unit}</span>
                </li>
              ))}
            </ul>
            {key === "startup" && (
              <p className="mt-5 border-t pt-4 text-sm leading-relaxed text-ink/75">
                <span className="font-medium text-accent">On the roadmap</span>
                {" · "}Faster, more consistent startup for Micro.
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

function Method() {
  return (
    <details className="my-6 rounded-xl border px-5 text-sm leading-relaxed text-ink/75">
      <summary className="cursor-pointer py-4 font-medium text-ink">How we measured</summary>
      <div className="max-w-4xl space-y-3 pb-5">
        <p>December 26, 2026 · Windows 11 Pro · 8 GB RAM. We opened a private window with no website loaded. Micro showed its new tab screen. Other browsers received an about:blank address. We used fresh profiles, discarded one warm-up launch and took the median of three runs for each metric.</p>
        <p>Timing starts when we launch the process and stops when Windows reports its first main window. The page may still be loading. We sampled private RAM (working set) and process count 30 seconds later, including child processes such as WebView2. Shared memory is excluded.</p>
        <p>App size counts files in the application folder once per file, excluding cached installers, user profiles and separately installed runtimes. Micro relies on Windows WebView2. Chrome, Firefox and Helium were measured from unpacked distributions. One MB is one million bytes.</p>
        <p>Startup and memory use can vary between launches. These are the ranges we recorded.</p>
        <ul className="grid gap-x-5 gap-y-3 sm:grid-cols-2">
          {browsers.map(browser => (
            <li key={browser.name}>
              <strong className="block font-medium text-ink">{browser.edition} {browser.version}</strong>
              {browser.timeRange} ms · {browser.ramRange} MB
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}

const zen = "https://docs.zen-browser.app";
const helium = "https://helium.computer/";
const repo = "https://github.com/MicroBrowser/Micro";
const chrome = "https://support.google.com/chrome/answer/";
const edge = "https://support.microsoft.com/en-us/edge/";
const firefox = "https://support.mozilla.org/en-US/kb/";
const diagnostics = "https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/data-privacy";

type Cell = string | [string, string];
const rows: [string, Cell, Cell, Cell, Cell, Cell, Cell, Cell][] = [
  ["Engine", ["WebView2", repo], "Blink", "Blink", "Gecko", "Blink", "Blink", "Gecko"],
  ["Spaces", ["Yes", "/docs/tabs"], ["Tab groups", chrome+"2391819"], ["Workspaces", edge+"getting-started-with-microsoft-edge-workspaces"], ["Tab groups", firefox+"tab-groups"], "Tab groups", ["Tab groups", helium], ["Workspaces", zen + "/user-manual/workspaces"]],
  ["Blocks ads by default", ["Yes", "/docs/privacy"], ["Intrusive ads", chrome+"7632919"], ["Tracker protection", edge+"learn-about-tracking-prevention-in-microsoft-edge"], ["Tracker protection", firefox+"enhanced-tracking-protection-firefox-desktop"], ["Yes", "https://brave.com/shields/"], ["Yes", helium], ["Tracking protection", zen + "/security"]],
  ["No account needed", "Yes", "Yes", "Yes", "Yes", "Yes", "Yes", "Yes"],
  ["Open source", ["Yes · MPL 2.0", repo+"/blob/main/LICENSE"], "No", "No", ["Yes", "https://github.com/mozilla-firefox/firefox"], ["Yes", "https://github.com/brave/brave-browser"], ["Yes", "https://github.com/imputnet/helium"], ["Yes", "https://github.com/zen-browser/desktop"]],
  ["No telemetry by default", ["No", diagnostics], ["No", chrome+"14746339"], ["No", "https://learn.microsoft.com/en-us/deployedge/microsoft-edge-privacy-whitepaper"], ["No", firefox+"technical-and-interaction-data"], ["No · P3A", "https://brave.com/blog/privacy-preserving-product-analytics-p3a/"], ["Yes", helium], ["Yes", "https://zen-browser.app/privacy-policy/"]],
  ["Two pages at once", ["Side by side or stacked", "/docs/split-view"], ["Side by side", chrome+"16971124"], "Split screen", "Split view", "Split view", ["Split view", helium], ["Split view", zen + "/user-manual/split-view"]],
  ["Inactive tabs", ["Adaptive sleep", "/docs/performance"], ["Memory Saver", chrome+"12929150"], "Sleeping tabs", "Tab unloading", "Memory Saver", ["Hibernate", helium], ["Tab unloading", zen + "/guides/about-config-flags"]],
];

export default function BenchmarksSection() {
  return (
    <section id="benchmarks" className="mx-auto my-24 max-w-[1240px] scroll-mt-24 px-5 text-ink">
      <h2 className="h2-display text-center">How Micro compares on Windows</h2>
      <p className="mx-auto mt-5 max-w-2xl text-center text-ink/75">
        We tested Micro {browsers[0].version} and six other browsers on one Windows 11 PC.
        <strong className="mt-1 block font-semibold text-accent">Shorter bars mean lower values.</strong>
      </p>
      <ComparisonCharts />
      <Method />
      <h3 className="mt-14 mb-5 text-3xl font-semibold tracking-tight">Browser features</h3>
      <div data-reveal="fade" className={styles.comparison + " overflow-x-auto rounded-2xl border"} tabIndex={0} role="region" aria-label="Browser feature comparison">
        <table className="w-full min-w-[960px] table-fixed text-left text-sm [&_th:first-child]:sticky [&_th:first-child]:left-0 [&_th:first-child]:bg-background">
          <thead><tr><th scope="col" className="px-2 py-4 xl:px-4">Windows</th>{browsers.map(({name},i)=><th key={name} scope="col" className={"px-2 py-4 xl:px-4 font-semibold "+(i===0?"bg-accent/10":"")}><BrowserLabel name={name} /></th>)}</tr></thead>
          <tbody>{rows.map(([name,...cells])=><tr key={name} className="border-t even:bg-ink/[.025]">
            <th scope="row" className="px-2 py-4 xl:px-4 font-medium">{name}</th>
            {cells.map((cell,i)=><td key={i} className={"px-2 py-4 xl:px-4 "+(i===0?"bg-accent/10 font-medium":"text-ink/75")}>
              {typeof cell === "string" ? cell : <a className="underline decoration-ink/20 underline-offset-4 hover:text-accent" href={cell[1]}>{cell[0]}</a>}
            </td>)}
          </tr>)}</tbody>
        </table>
      </div>
      <p data-reveal className="mt-4 text-sm leading-relaxed text-ink/70">Micro has no first-party browsing analytics. WebView2 sends required diagnostics to Microsoft. Open source refers to the browser app. Micro uses the separately distributed WebView2 runtime.</p>
    </section>
  );
}
