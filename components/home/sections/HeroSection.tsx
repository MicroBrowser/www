import RepoStars from "@/components/RepoStars";
import GithubIcon from "@/components/icons/Size19pxIcon";
import HeroCurve from "./HeroCurve";
import DownloadButton from "../layout/DownloadButton";
import { BrowserPreview } from "./BrowserPreview";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative z-[1] flex flex-col items-center overflow-hidden bg-hero px-4 pt-[108px] text-ink md:pt-[128px] lg:pt-[clamp(124px,9vw,168px)]"
    >
      <div aria-hidden="true" className="hero-sky pointer-events-none absolute inset-0 overflow-hidden" />
      <div aria-hidden="true" className="hero-grain pointer-events-none absolute inset-0" />
      <h1 className="relative max-w-[22ch] text-center font-sans text-[32px] leading-[1.1] font-medium tracking-[-0.035em] text-balance md:text-[clamp(36px,3.5vw,68px)] lg:max-w-none">
        A little browser for a lot of the web.
      </h1>
      <div className="relative mt-[26px] flex w-full flex-wrap items-center justify-center gap-3 text-[15.5px] leading-5 font-[550] tracking-tight min-[721px]:mt-8">
        <DownloadButton showOptions className="inline-flex min-h-12 w-[271px] max-w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-ink pl-5 text-background shadow-[0_8px_30px_#07154738] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4" />
        <a href="https://github.com/MicroBrowser/Micro" className="inline-flex min-h-12 px-5 max-w-full items-center justify-center gap-2.5 rounded-full border border-ink/25 bg-ink/10 max-[486px]:bg-background/50 backdrop-blur-sm transition-colors hover:bg-ink/20 focus-visible:outline-2 focus-visible:outline-offset-4 [&_svg]:size-4">
          <GithubIcon /> Star on GitHub <RepoStars />
        </a>
      </div>
      <div className="relative -mb-[1vw] lg:-mb-[4vw] mt-[36px] w-full max-w-[568px] md:mt-[48px] md:max-w-[680px] lg:mt-[3.2vw] lg:w-[77.4vw] lg:max-w-[1200px]">
        <div className="overflow-hidden rounded-[1.4%/2.2%] bg-card shadow-[0_0_0_1px_rgb(0_0_0/0.22),0_18px_50px_rgb(0_0_0/0.22)]">
          <BrowserPreview priority sizes="(min-width: 1550px) 1200px, (min-width: 1024px) 77.4vw, (min-width: 768px) 680px, (min-width: 600px) 568px, calc(100vw - 32px)" />
        </div>
      </div>
      <HeroCurve />
    </section>
  );
}
