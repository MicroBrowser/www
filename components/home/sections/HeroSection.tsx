import WindowsIcon from "@/components/icons/WindowsIcon";
import GithubIcon from "@/components/icons/Size19pxIcon";
import { browsers } from "./windowsResults";
import HeroStage from "./HeroStage";
import DownloadButton from "../layout/DownloadButton";

export default function HeroSection() {
  const micro = browsers[0];
  return (
    <HeroStage>
      <a href="#benchmarks" className="relative mb-5 inline-flex min-h-9 items-center gap-2 rounded-full border border-white/25 bg-black/20 py-1 pr-3 pl-1 text-sm font-medium shadow-sm backdrop-blur-md transition-colors hover:bg-black/35 focus-visible:outline-2 focus-visible:outline-offset-4">
        <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-slate-900">New</span>
        Compare seven Windows browsers
        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 fill-none stroke-current" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10m-5-5 5 5-5 5" /></svg>
      </a>
      <h1 className="relative text-center text-[clamp(2.15rem,8.5vw,3.5rem)] sm:whitespace-nowrap sm:text-[min(5.45vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-balance">
        A little browser{" "}
        <span className="bg-linear-to-b from-white to-[#ffdbc5] bg-clip-text text-transparent">for a lot of the web.</span>
      </h1>
      <p className="relative mt-4 max-w-[31rem] text-center text-[clamp(1.06rem,0.96rem+0.35vw,1.28rem)] leading-[1.5] tracking-[-0.012em] text-balance text-white/95 [text-shadow:0_1px_18px_#14294799] min-[900px]:max-w-[44rem]">
        Built on Windows WebView2. Just {micro.disk} MB installed and {Math.round(micro.memory)} MB of RAM at rest in our tests. Free and open source.
      </p>
      <div className="relative mt-6 flex w-full flex-wrap items-center justify-center gap-3 text-[15.5px] leading-5 font-[550] tracking-tight">
        <DownloadButton className="inline-flex min-h-12 w-[271px] max-w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-white px-5 text-[#0b1f36] shadow-[0_8px_30px_#07154738] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4"><WindowsIcon /></DownloadButton>
        <a href="https://github.com/MicroBrowser/Micro" className="inline-flex h-12 px-6 items-center justify-center gap-[9px] rounded-full text-[15.5px] tracking-[-.012em] font-[550] text-white bg-white/[.16] shadow-[inset_0_0_0_.5px_rgb(255_255_255/0.4)] hover:bg-white/[.24] active:scale-[.98] transition focus-visible:outline-2 focus-visible:outline-offset-4 [&_svg]:size-4">
          <GithubIcon /> Star on GitHub
        </a>
      </div>
      <p className="relative mt-3 text-center text-balance text-xs sm:text-sm font-medium text-white/90 [text-shadow:0_1px_6px_#142947]">Version {micro.version} · 10.69 MB download · Windows x64</p>
    </HeroStage>
  );
}
