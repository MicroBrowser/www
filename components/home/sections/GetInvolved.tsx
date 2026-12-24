import RepoStars from "@/components/RepoStars";
import Link from "next/link";
import GithubIcon from "@/components/icons/Size19pxIcon";

const repository = "https://github.com/MicroBrowser/Micro";
const commands = [
  "git clone " + repository + ".git",
  "cd Micro",
  "pnpm install --frozen-lockfile",
  "pnpm tauri dev",
];
const linkStyle = "text-accent underline decoration-current/50 underline-offset-4 hover:decoration-current";

export default function GetInvolved() {
  return (
    <section id="get-involved" aria-labelledby="involve-heading"
      className="mx-auto grid w-full max-w-[var(--site-width)] gap-9 px-4 pt-12 text-left md:px-8 lg:grid-cols-2 lg:gap-16 xl:gap-24 xl:px-14">
      <div>
        <h2 id="involve-heading" className="h2-display">Get involved</h2>
        <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-ink/85 md:text-lg">
          Help improve MicroBrowser for Windows by testing sites you use every day.
          If something breaks, <a className={linkStyle} href="https://github.com/MicroBrowser/Micro/issues/new?template=bug.yml">report a bug</a> and
          tell us how to reproduce it. You can also suggest a feature or flag a missing step in the docs.
        </p>
        <Link href="/release-notes" className="mt-5 inline-block text-base font-medium text-accent hover:underline">
          See what’s new <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="min-w-0 border-t pt-7 lg:border-0 lg:pt-2">
        <h3 className="h3-serif">Run Micro locally</h3>
        <p className="mt-3 max-w-[64ch] text-base leading-relaxed text-ink/75">
          Check the{" "}
          <a href={repository + "#run-from-source"} className={linkStyle}>Windows build instructions</a> and run these commands in PowerShell.
        </p>
        <pre className="my-5 rounded-xl border bg-card p-4 font-mono text-[13px] leading-7 whitespace-pre-wrap text-ink sm:px-6 sm:text-sm">
          <code>{commands.map((command) => (
            <span key={command} className="block pl-[2ch] -indent-[2ch] break-all before:text-ink/50 before:content-['$_']">{command}</span>
          ))}</code>
        </pre>
        <a href={repository}
          className="inline-flex items-center gap-2.5 rounded-full border border-ink/20 px-5 py-3 text-base font-medium transition-colors hover:border-ink/40 hover:bg-ink/5">
          <GithubIcon /> Code on GitHub <RepoStars />
        </a>
      </div>
    </section>
  );
}
