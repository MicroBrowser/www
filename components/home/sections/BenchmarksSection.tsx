const browsers = [
  ["Chrome", "/shared/chrome.png"],
  ["Edge", "/browser-logos/edge.svg"],
  ["Firefox", "/shared/firefox.png"],
  ["Brave", "/browser-logos/brave-mark.svg"],
  ["Zen", "/browser-logos/zenbrowser-mark.svg"],
  ["Opera", "/browser-logos/opera-mark.svg"],
] as const;

export default function BenchmarksSection() {
  return (
    <section className="mx-auto my-20 w-full max-w-[1440px] px-5 md:my-32 md:px-10" id="benchmarks">
      <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[28px] border border-ink/8 bg-card/55 px-5 py-12 text-center shadow-[0_18px_60px_rgb(20_24_48/0.045)] sm:px-10 sm:py-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-[15%] top-[-120px] h-[240px] rounded-full bg-[#315cf5]/[0.06] blur-[70px]" />
        <div className="relative">
          <p className="caption text-ink/50">Benchmarks</p>
          <h2 className="h2-display mx-auto mt-4 max-w-[18ch]">Coming soon</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ink/60 sm:text-lg">
            See how MicroBrowser compares with six other browsers on Windows.
          </p>
          <ul aria-label="Browsers in the upcoming comparison" className="mx-auto mt-9 grid max-w-[820px] grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {browsers.map(([name, logo]) => (
              <li key={name} className="flex min-h-11 justify-center items-center gap-2.5 rounded-full border border-ink/10 bg-card/85 px-2 py-2 text-sm text-ink/75 shadow-[0_2px_8px_rgb(0_0_0/0.035)] ">
                <img src={logo} alt="" className="size-5 shrink-0 object-contain" />
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
