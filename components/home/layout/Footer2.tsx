/* Adapted from github.com/Atnatewoss/website under MPL-2.0. https://mozilla.org/MPL/2.0/ */
import Image from "next/image";
import Link from "next/link";
import WindowsIcon from "@/components/icons/WindowsIcon";
// import GithubIcon from "@/components/icons/Size19pxIcon";
import DownloadButton, { downloadPage } from "./DownloadAction";
import { FooterCta } from "./FooterCta";
import { FooterMark } from "./FooterMark";
import { Reveals } from "./Reveals";
import styles from "./site-footer.module.css";

// const repo = "https://github.com/MicroBrowser/Micro";
const columns = [
  { title: "Product", links: [
    ["Features", "/features"], ["Compare", "/#benchmarks"], ["Download", downloadPage],
    ["Release notes", "/release-notes"], ["Blog", "/blog"], ["FAQ", "/#faq"],
  ] },
  { title: "Resources", links: [
    ["Docs", "/docs"], ["Get involved", "/#get-involved"], // ["Source code", repo],
    // ["Website source", "https://github.com/MicroBrowser/www"], ["Report an issue", repo + "/issues"],
  ] },
  { title: "Legal", links: [
    // ["Website license", "https://github.com/MicroBrowser/www/blob/main/LICENSE"],
    // ["Credits", "https://github.com/MicroBrowser/www/blob/main/NOTICE.md"],
    ["Privacy policy", "/privacy"], ["Security", "/security"], // ["Browser license", repo + "/blob/main/LICENSE"],
  ] },
];

export default function Footer2() {
  return (
    <footer id="site-footer" className={`micro-ending ${styles.footer}`}>
      <Reveals />
      <FooterCta>
        <h2 id="cta-title" data-reveal>A little browser.<span> A lot of web.</span></h2>
        <div className={styles.get} data-reveal style={{ "--delay": "0.08s" } as React.CSSProperties}>
          <div className={styles.downloads}>
            <DownloadButton className="whitespace-nowrap"><WindowsIcon /></DownloadButton>
            {/* <a href={repo}><GithubIcon /> Star on GitHub</a> */}
          </div>
          <p className={styles.note}>Free and open source.<span>Available for Windows x64.</span>
            <span><Link href="/docs#get-micro" className="underline underline-offset-4">Installation help</Link>{/* · <a href={repo + "#run-from-source"} className="underline underline-offset-4">Build from source</a> */}</span>
          </p>
        </div>
      </FooterCta>
      <FooterMark />
      <div className={`container-page ${styles.top}`}>
        <div className={styles.brand}>
          <Link href="/" className="inline-flex items-center gap-2.5 text-xl font-semibold tracking-tight">
            <Image src="/icon-512.png" alt="" width={32} height={32} />MicroBrowser
          </Link>
          <p>An open-source browser for Windows.</p>
          {/* <ul className={styles.social}>
            <li><a href={repo} aria-label="GitHub"><GithubIcon /></a></li>
            <li>
              <a href="https://t.me/microbrowser" aria-label="Telegram" title="Micro on Telegram">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M21.7 3.6 18.5 20c-.2 1-.9 1.2-1.7.7l-5.1-3.8-2.5 2.4c-.3.3-.5.5-1 .5l.4-5.2L18 6.1c.4-.4-.1-.6-.6-.3L5.8 13.1.9 11.6c-1-.3-1-1 .2-1.5l19-7.4c.9-.3 1.8.1 1.6.9Z" />
                </svg>
              </a>
            </li>
          </ul> */}
        </div>
        {columns.map(({ title, links }) => (
          <nav key={title} className={styles.column} aria-label={title}>
            <h2>{title}</h2>
            <ul>{links.map(([label, href]) => (
              <li key={label}>{href.startsWith("/") && href !== downloadPage ? <Link href={href}>{label}</Link> : <a href={href}>{label}</a>}</li>
            ))}</ul>
          </nav>
        ))}
      </div>
      <div className={styles.returnRow}>
        <a className={styles.backToTop} href="#top">
          Back to top
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 13V3m-5 5 5-5 5 5" />
          </svg>
        </a>
      </div>
      <div className={`container-page ${styles.base}`}>
        <p>© {new Date().getFullYear()} MicroBrowser. Browser and website code licensed under MPL 2.0.</p>
        <p>Made by {/* <a href="https://github.com/MicroBrowser">MicroBrowser contributors</a> */}MicroBrowser contributors</p>
      </div>
    </footer>
  );
}
