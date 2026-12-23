import Link from "next/link";
import SectionLink from "./SectionLink";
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
              aria-label="MicroBrowser on GitHub"
              className="mt-6 inline-flex size-10 items-center justify-center rounded-full border border-ink/10 text-ink/65 transition-colors hover:border-ink/25 hover:text-ink"
            >
              <Size19pxIcon />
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
          <p className="flex items-center gap-2">
            <span>Windows release in development</span>
            <span aria-hidden="true" className="grid size-7 place-items-center rounded-full border border-ink/20 text-ink/75">
              <svg viewBox="0 0 48 48" aria-hidden="true" className="size-[18px]" fill="none">
                <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="1.7" />
                <path d="M6.5 24h35M24 6c5 5 7.5 11 7.5 18S29 37 24 42M24 6c-5 5-7.5 11-7.5 18S19 37 24 42M10 13.5h28M10 34.5h28" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
