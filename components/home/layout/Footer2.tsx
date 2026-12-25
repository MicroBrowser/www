import RepoStars from "@/components/RepoStars";
import Link from "next/link";
import SectionLink from "./SectionLink";
import ThemePicker from "./ThemePicker";
import Image from "next/image";
import Size19pxIcon from "@/components/icons/Size19pxIcon";

const linkClass = "inline-block py-1 text-sm text-ink/75 transition-colors hover:text-ink";

export default function Footer2() {
  return (
    <footer id="site-footer" role="contentinfo" className="relative z-[1] w-full border-t border-ink/8 bg-background text-ink">
      <div className="mx-auto w-full max-w-[var(--site-width)] px-4 pt-12 pb-8 md:px-8 md:pt-20 xl:px-14">
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-[1.6fr_1fr_1fr_1fr] md:gap-6 lg:gap-16">
          <div className="col-span-2 max-w-[360px] sm:col-span-3 md:col-span-1">
            <Link href="/" aria-label="MicroBrowser home" className="inline-flex items-center gap-3">
              <Image src="/icon-512.png" alt="" width="40" height="40" className="size-10 rounded-[12px]" />
              <span className="text-[19px] font-semibold tracking-[-0.03em]">MicroBrowser</span>
            </Link>
            <p className="mt-5 max-w-[340px] text-[15px] leading-relaxed text-ink/75 text-balance">
              A little browser for a lot of the web. Built for Windows.
            </p>
            <a
              href="https://github.com/MicroBrowser/Micro"
              target="_blank"
              rel="noreferrer"
              title="MicroBrowser on GitHub"
              className="mt-6 inline-flex h-10 gap-2 px-3 items-center justify-center rounded-full border border-ink/10 text-ink/65 transition-colors hover:border-ink/25 hover:text-ink"
            >
              <Size19pxIcon /><span className="sr-only">Micro on GitHub</span><RepoStars />
            </a>
          </div>

          <nav aria-label="Product links">
            <h2 className="text-[14px] font-semibold">Product</h2>
            <ul className="mt-3 flex flex-col gap-1.5 text-sm">
              <li><SectionLink className={linkClass} href="/#features">Features</SectionLink></li>
              <li><Link className={linkClass} href="/security">Security</Link></li>
              <li><Link className={linkClass} href="/release-notes">Release notes</Link></li>
              <li><Link className={linkClass} href="/blog">Blog</Link></li>
              <li><a className={linkClass} href="/#closing">Download</a></li>
            </ul>
          </nav>

          <nav aria-label="Resources links">
            <h2 className="text-[14px] font-semibold">Resources</h2>
            <ul className="mt-3 flex flex-col gap-1.5 text-sm">
              <li><Link className={linkClass} href="/docs">Documentation</Link></li>
              <li><SectionLink className={linkClass} href="/#get-involved">Get involved</SectionLink></li>
              <li><SectionLink className={linkClass} href="/#faq">FAQ</SectionLink></li>
            </ul>
          </nav>

          <nav aria-label="Project links" className="col-span-2 sm:col-span-1">
            <h2 className="text-[14px] font-semibold">Project</h2>
            <ul className="mt-3 flex flex-col gap-1.5 text-sm">
              <li><a className={linkClass} href="https://github.com/MicroBrowser" target="_blank" rel="noreferrer">GitHub organization</a></li>
              <li><a className={linkClass} href="https://github.com/MicroBrowser/Micro" target="_blank" rel="noreferrer">Micro repository</a></li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-ink/10 pt-6 text-[13px] text-ink/75 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 MicroBrowser</p>
          <div className="flex items-center justify-between gap-4">
            <span>Windows release in development</span>
            <ThemePicker />
          </div>
        </div>
      </div>
    </footer>
  );
}
