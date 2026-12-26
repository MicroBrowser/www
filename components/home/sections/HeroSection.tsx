import DownloadCount from "./DownloadCount";
import WindowsIcon from "@/components/icons/WindowsIcon";
// import GithubIcon from "@/components/icons/Size19pxIcon";
import { windowsRelease as micro } from "@/content/windows-release";
import Link from "next/link";
import styles from "./HeroStage.module.css";
import HeroComparison from "./HeroComparison";
import HeroStage from "./HeroStage";
import DownloadButton from "../layout/DownloadButton";

export default function HeroSection() {
  return (
    <HeroStage>
      <Link href={micro.changelog} className={styles.announcement}>
        Micro {micro.version} · Restore backups during setup
        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 3 5 5-5 5" />
        </svg>
      </Link>
      <h1 className="relative text-center text-[clamp(2.15rem,8.5vw,3.5rem)] sm:whitespace-nowrap sm:text-[min(5.45vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-balance">
        A little browser{" "}
        <span className="bg-linear-to-b from-white to-[#ffdbc5] bg-clip-text text-transparent">for a lot of the web.</span>
      </h1>
      <div className={styles.description}>
        <p>Lightweight and private. Just {micro.installedMB} MB installed.<span className="hidden min-[540px]:inline"> Free and open source.</span></p>
        <HeroComparison />
      </div>
      <div className="relative mt-6 flex w-full flex-wrap items-center justify-center gap-3 text-[15.5px] leading-5 font-[550] tracking-tight">
        <DownloadButton className="inline-flex min-h-12 w-[271px] max-w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-white px-5 text-[#0b1f36] shadow-[0_8px_30px_#07154738] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4"><WindowsIcon /></DownloadButton>
        {/* <a href="https://github.com/MicroBrowser/Micro" className="inline-flex h-12 px-6 items-center justify-center gap-[9px] rounded-full text-[15.5px] tracking-[-.012em] font-[550] text-white bg-white/[.16] shadow-[inset_0_0_0_.5px_rgb(255_255_255/0.4)] hover:bg-white/[.24] active:scale-[.98] transition focus-visible:outline-2 focus-visible:outline-offset-4 [&_svg]:size-4">
          <GithubIcon /> Star on GitHub
        </a> */}
      </div>
      <p className="relative mt-3 text-center text-balance text-xs sm:text-sm font-medium text-white/90 [text-shadow:0_1px_6px_#142947]">Version {micro.version} · {micro.downloadMB} MB download · Windows x64<DownloadCount /><span className="block min-[540px]:hidden">Free and open source.</span></p>
    </HeroStage>
  );
}
