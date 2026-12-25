import WindowsIcon from "@/components/icons/WindowsIcon";
import GithubIcon from "@/components/icons/Size19pxIcon";
import HeroStage from "./HeroStage";
import DownloadButton from "../layout/DownloadButton";

export default function HeroSection() {
  return (
    <HeroStage>
      <h1 className="relative whitespace-nowrap text-center text-[min(5.45vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-balance">
        A little browser{" "}
        <span className="bg-linear-to-b from-white to-[#ffdbc5] bg-clip-text text-transparent">for a lot of the web.</span>
      </h1>
      <p className="relative mt-6 max-w-[31rem] text-center text-[clamp(1.06rem,0.96rem+0.35vw,1.28rem)] leading-[1.5] tracking-[-0.012em] text-balance text-white/95 [text-shadow:0_1px_18px_#14294799] min-[900px]:max-w-[44rem]">
        A free, open-source browser for Windows. Organize tabs by project, compare pages side by side and hide distractions on any site.
      </p>
      <div className="relative mt-8 flex w-full flex-wrap items-center justify-center gap-3 text-[15.5px] leading-5 font-[550] tracking-tight">
        <DownloadButton className="inline-flex min-h-12 w-[271px] max-w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-white px-5 text-[#0b1f36] shadow-[0_8px_30px_#07154738] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4"><WindowsIcon /></DownloadButton>
        <a href="https://github.com/MicroBrowser/Micro" className="inline-flex h-12 px-6 items-center justify-center gap-[9px] rounded-full text-[15.5px] tracking-[-.012em] font-[550] text-white bg-white/[.16] shadow-[inset_0_0_0_.5px_rgb(255_255_255/0.4)] hover:bg-white/[.24] active:scale-[.98] transition focus-visible:outline-2 focus-visible:outline-offset-4 [&_svg]:size-4">
          <GithubIcon /> Star on GitHub
        </a>
      </div>
    </HeroStage>
  );
}
