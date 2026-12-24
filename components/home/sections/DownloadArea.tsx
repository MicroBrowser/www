import RepoStars from "@/components/RepoStars";
import DownloadButton from "../layout/DownloadButton";

export default function DownloadArea() {
  return (
    <div className="relative overflow-hidden pt-16 pb-8 md:pt-20 md:pb-10">
      <div aria-hidden="true" className="absolute left-1/2 aspect-[2034/978] w-[max(165vw,1400px)] -translate-x-1/2 rounded-[50%] top-8 md:top-10 bg-linear-to-b from-hero-pale via-hero-light via-15% to-hero shadow-[0_-20px_60px_-10px_var(--color-glow)]" />
      <div className="relative flex flex-col items-center gap-3 px-5">
        <DownloadButton showOptions className="flex h-[50px] w-full max-w-[443px] items-center justify-center gap-3 rounded-full bg-ink px-4 text-base font-medium sm:text-[17px] text-background hover:opacity-85" />
        <p className="text-center text-sm leading-5 text-ink/80">
          <a className="mb-1 block text-ink/80 hover:underline" href="https://github.com/MicroBrowser/Micro">Star on GitHub <RepoStars /></a>
          MicroBrowser for Windows is in development.
        </p>
      </div>
    </div>
  );
}
