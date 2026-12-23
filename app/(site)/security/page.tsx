import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/security", "Security - MicroBrowser",
  "How Micro handles site permissions, browsing data, private sessions and backups on Windows.");

const sections = [
  ["protection", "How Micro protects you"],
  ["data", "Your browsing data"],
  ["faq", "FAQ"],
  ["updates", "Security updates"],
];

const questions = [
  ["Can a website use my camera or microphone?", "Open Site controls in the address bar to see what you’ve allowed for that site. Choose Ask to get a prompt or Block to deny access. Review camera and microphone separately."],
  ["Does private browsing make me anonymous?", "No. Websites can still see your connection and recognize accounts you sign in to. Private pages stay out of Micro’s history and saved sessions. Close all private windows to end the session."],
  ["What happens to private downloads?", "Files you download stay on your PC. Remove them separately if you no longer need them."],
  ["How do I sign out of just one site?", "Open Site controls and clear the site’s cookies. You can also remove its stored data in Settings under Privacy & security. This can reset preferences on that site."],
  ["Why do I still see ads?", "Micro blocks requests to known ad and tracking services. A site can also serve ads directly. If a page breaks, you can make an exception for that site and reload. The exception also applies to its subdomains."],
  ["Is my companion always listening?", "Pets are off by default. With voice search enabled, use click to speak for control over when the microphone is active. Optional wake phrase listening keeps the microphone on until you stop it, switch profiles, enter private browsing or exit."],
];

export default function Security() {
  return (
    <main id="main" className="mx-auto w-full max-w-[1080px] px-6 pb-32 pt-32 text-ink md:px-12 md:pt-44">
      <div className="flex items-center gap-2 text-xl font-semibold tracking-tight">
        <Image src="/icon-512.png" alt="" width={32} height={32}/>MicroBrowser
      </div>
      <h1 className="mt-4 mb-16 text-6xl tracking-[-.06em] md:mb-28 md:text-7xl">Security</h1>
      <div className="grid items-start gap-12 md:grid-cols-[1fr_1.65fr]">
        <nav aria-label="Security sections" className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-ink/70 md:sticky md:top-28 md:flex-col">
          {sections.map(([id, title]) => <a key={id} href={"#" + id} className="hover:text-accent">{title}</a>)}
        </nav>
        <div className="space-y-20 leading-relaxed text-ink/80 [&_section]:scroll-mt-28 [&_h2]:mb-5 [&_h2]:text-[clamp(2rem,4vw,3.1rem)] [&_h2]:leading-[1.06] [&_h2]:tracking-[-.05em] [&_h2]:text-ink [&_h3]:mt-7 [&_h3]:mb-1 [&_h3]:font-semibold [&_h3]:text-ink [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4">
          <section id="protection">
            <h2>How Micro protects you</h2>
            <p>When you open a page, the site may ask to show notifications, use your location or access a device. You can review those decisions without leaving the page.</p>
            <h3>Permissions for each site</h3>
            <p>Open Site controls beside the address. Choose Ask, Allow or Block for each permission. If you only need a quiet afternoon, silence website notifications without resetting the permissions you’ve saved.</p>
            <h3>Ads and trackers</h3>
            <p>In Settings, open Privacy &amp; security. You can block ads and trackers separately. The daily count on a new tab measures blocked requests, so a single ad may account for several entries.</p>
            <h3>Browser and website code</h3>
            <p>Micro uses Microsoft Edge WebView2 to display websites on Windows. The browser interface has its own content security policy that restricts which scripts it can run.</p>
            <p className="mt-6"><Link href="/docs/privacy">Review your privacy settings</Link></p>
          </section>
          <section id="data">
            <h2>Your browsing data</h2>
            <p>Use separate local profiles for work and personal accounts. Each keeps its own tabs and history. Language and keyboard shortcuts are shared across profiles.</p>
            <h3>Private sessions</h3>
            <p>Press Ctrl+Shift+N to open a private session. Pages you visit there stay out of saved sessions and history. Files you download remain on disk.</p>
            <h3>Moving to a new PC</h3>
            <p>Choose the profiles and data you want to include in an encrypted .micro backup. Keep the password separate from the file. <Link href="/docs/backup">Read the backup guide</Link>.</p>
          </section>
          <section id="faq">
            <h2>FAQ</h2>
            {questions.map(([title, answer]) => <details key={title} className="group border-b border-border">
              <summary className="flex cursor-pointer list-none items-center gap-3 py-5 font-medium text-ink"><span aria-hidden="true" className="group-open:rotate-45">+</span>{title}</summary>
              <p className="pb-6 pl-6">{answer}</p>
            </details>)}
          </section>
          <section id="updates">
            <h2>Security updates</h2>
            <p>Micro for Windows is in development. Follow the <Link href="/release-notes#changelog">development changelog</Link> for changes to site controls, privacy settings and the browser runtime.</p>
          </section>
        </div>
      </div>
    </main>
  );
}
