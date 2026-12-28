import layout from "../blog/blog.module.css";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/privacy", "Privacy policy - MicroBrowser",
  "How MicroBrowser handles browsing data, visits to microbrowser.app and support email, and how to make a privacy request.");

const sections = [
  ["browser", "Browsing on Windows", <>
    <p>This policy covers the Micro browser for Windows, microbrowser.app and Micro support. Micro stores your profile on your PC, including bookmarks, history, notes, settings and saved sessions. Micro has no built-in analytics that report your browsing history to us.</p>
    <p>Private pages stay out of Micro’s history and saved sessions. Downloaded files and exported backups remain wherever you save them. Delete those copies separately when you no longer need them.</p>
  </>],
  ["connections", "Searches and connections", <>
    <p>Websites receive your requests and IP address, including in private windows. Your search provider receives the queries you submit. A site may also receive information you share through forms, uploads or permissions such as location, camera and microphone access.</p>
    <p>Micro uses Microsoft WebView2 to display pages. Microsoft receives required diagnostics and may receive optional diagnostics depending on your Windows settings. SmartScreen can check URLs and download information with Microsoft. See <a href="https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/data-privacy">Microsoft’s WebView2 privacy documentation</a>.</p>
  </>],
  ["website", "Website and downloads", <>
    <p>Vercel hosts microbrowser.app and processes requests to serve the site. We use <a href="https://vercel.com/docs/analytics/privacy-policy">Vercel Web Analytics</a> to measure page views and installer requests on this website. These measurements do not cover pages you browse in Micro.</p>
    <p>GitHub hosts our releases. When you check for updates or download a release, GitHub receives the request, including your IP address. We use aggregate download counts to understand release usage. Reports you post in our public GitHub issue tracker are visible to others.</p>
  </>],
  ["support", "Support email", <>
    <p>When you email support@microbrowser.app, we use your email address, name if provided, message and attachments to respond to you and investigate the issue. We do not add support contacts to a marketing list.</p>
    <p>Forward Email routes incoming mail to Gmail. We use Gmail to manage correspondence and Mailjet to relay outgoing mail. These providers may process message content, addresses and delivery information. Messages and attachments can remain in our mailbox after a request is closed. Please remove passwords, private links and unrelated personal details from screenshots or logs before sending them.</p>
  </>],
  ["choices", "Your choices and requests", <>
    <p>Use Micro’s <Link href="/docs/privacy">privacy settings</Link> to clear browsing data and review site permissions. Clearing local data does not remove information already sent to websites or support.</p>
    <p>To ask about this policy or request access, correction or deletion of information you shared with MicroBrowser, email <a href="mailto:support@microbrowser.app">support@microbrowser.app</a>. Include enough detail to identify the correspondence. We may need to verify your request.</p>
  </>],
] as const;

export default function PrivacyPolicy() {
  return (
    <main id="main" className="mx-auto w-full max-w-[var(--site-width)] flex-1 px-4 md:px-8 xl:px-14">
      <div className={layout.frame}>
        <aside className={layout.rail}>
          <span className={layout.kicker}>
            <svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.7" aria-hidden="true"><path d="M12 2 3 6v6q0 6 9 10 9-4 9-10V6zM8 12l3 3 5-6"/></svg>
            MicroBrowser
          </span>
          <h1>Privacy policy</h1>
          <p>Updated December 28, 2026</p>
          <nav aria-label="Privacy policy sections" className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm text-ink/70 min-[851px]:flex-col">
            {sections.map(([id, title]) => <a key={id} href={"#" + id} className="hover:text-accent">{title}</a>)}
          </nav>
        </aside>
        <div className={layout.feed + " leading-relaxed [&_p+p]:mt-4 text-ink/80 [&_section]:scroll-mt-8 [&_h2]:mb-5 [&_h3]:mt-7 [&_h3]:mb-1 [&_h3]:font-semibold [&_h3]:text-ink [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4"}>
          <div className={layout.rule}>Data and privacy</div>
          {sections.map(([id, title, content]) => (
            <section key={id} id={id} className={layout.entry}>
              <h2>{title}</h2>
              {content}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
