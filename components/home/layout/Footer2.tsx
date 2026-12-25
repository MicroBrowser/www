/* Adapted from github.com/Atnatewoss/website under MPL-2.0. https://mozilla.org/MPL/2.0/ */
import Image from "next/image";
import Link from "next/link";
import WindowsIcon from "@/components/icons/WindowsIcon";
import GithubIcon from "@/components/icons/Size19pxIcon";
import DownloadButton from "./DownloadButton";
import { FooterCta } from "./FooterCta";
import { FooterMark } from "./FooterMark";
import { Reveals } from "./Reveals";
import styles from "./site-footer.module.css";

const repo = "https://github.com/MicroBrowser/Micro";
const columns = [
  { title: "Product", links: [
    ["Features", "/features"], ["Compare", "/#benchmarks"], ["Download", repo + "/releases"],
    ["Release notes", "/release-notes"], ["Blog", "/blog"], ["FAQ", "/#faq"],
  ] },
  { title: "Resources", links: [
    ["Docs", "/docs"], ["Get involved", "/#get-involved"], ["Source code", repo],
    ["Website source", "https://github.com/MicroBrowser/www"], ["Report an issue", repo + "/issues"],
  ] },
  { title: "Legal", links: [
    ["Website license", "https://github.com/MicroBrowser/www/blob/main/LICENSE"],
    ["Credits", "https://github.com/MicroBrowser/www/blob/main/NOTICE.md"],
    ["Privacy", "/docs/privacy"], ["Security", "/security"], ["Browser license", repo + "/blob/main/LICENSE"],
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
            <a href={repo}><GithubIcon /> Star on GitHub</a>
          </div>
          <p className={styles.note}>Free and open source.<span>The Windows installer is in development.</span>
            <span><a href={repo + "#run-from-source"} className="underline underline-offset-4">Build from source</a></span>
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
          <ul className={styles.social}>
            <li><a href={repo} aria-label="GitHub"><GithubIcon /></a></li>
          </ul>
        </div>
        {columns.map(({ title, links }) => (
          <nav key={title} className={styles.column} aria-label={title}>
            <h2>{title}</h2>
            <ul>{links.map(([label, href]) => (
              <li key={label}>{href.startsWith("/") ? <Link href={href}>{label}</Link> : <a href={href}>{label}</a>}</li>
            ))}</ul>
          </nav>
        ))}
      </div>
      <div className={`container-page ${styles.base}`}>
        <p>© {new Date().getFullYear()} MicroBrowser. Browser and website code licensed under MPL 2.0.</p>
        <p>Made by <a href="https://github.com/MicroBrowser">MicroBrowser contributors</a></p>
      </div>
    </footer>
  );
}
