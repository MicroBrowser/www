/* Adapted from github.com/Atnatewoss/website under MPL-2.0. https://mozilla.org/MPL/2.0/ */
import type { CSSProperties } from "react";
import styles from "./faq.module.css";

const questions = [
  ["What is MicroBrowser?", "Micro is a free, open-source browser for Windows. It uses Microsoft Edge WebView2 to display websites. You can put tabs across the top or along either side and open two pages side by side."],
  ["Is Micro a fork of Chromium or Firefox?", "No. Micro has its own Rust core and React interface, connected through Tauri. It uses Microsoft Edge WebView2 to render websites with Chromium. If the shared runtime is missing, it needs to be installed. WebView2 still uses memory while you browse."],
  ["Can I download Micro today?", "Yes. Select Download for Windows to get the latest x64 installer from GitHub. Run Micro-Windows-x64-setup.exe to install it for your account. The installer has no Windows publisher signature, so SmartScreen may show an unknown publisher warning."],
  ["Can I bring my bookmarks and history with me?", "Yes. During setup or later in Settings → Backup & transfer, choose a browser profile or import HTML bookmarks and CSV history. Choose Micro to restore an encrypted .micro backup as new profiles. You’ll need to sign in to websites again."],
  ["Can I keep work and personal accounts separate?", "Yes. Create a profile for each account to keep sign-ins, history and bookmarks separate. If you just want to set aside a project without signing out, use a Space to group its tabs and pins."],
  ["Does Micro block ads and trackers?", "Yes. Micro blocks requests to known ad and tracker domains by default. Ads served directly by the page can still appear, and you can make exceptions for individual sites."],
  ["What data does Micro collect?", "Micro saves your history, bookmarks and notes on your PC. The app has no built-in usage analytics. This website uses Vercel Web Analytics to count page views and installer requests. WebView2 sends required diagnostics to Microsoft. Windows settings control optional diagnostics. Websites and search engines receive the requests you send them."],
  ["Will my music stop if a tab goes to sleep?", "Micro keeps tabs awake while they play media. It also skips edited forms and both pages in a split view. To keep a particular dashboard running, add its site under Settings > Performance."],
  ["Does Micro allow popups?", "Yes. In Micro 0.1.1 and later, sign-in windows you open can send a reply back to the site. An orange dot on Site controls beside the address bar means a popup was blocked. For a trusted site, set Automatic popups to Allow in Permissions and try again. Choose Block to undo it, or manage your list in Settings > Privacy. Private tabs ignore those exceptions."],
  ["Can I use Micro on another PC?", "You can move your setup with an encrypted backup. In Settings, open Backup & transfer and choose Export. Select the profiles and data to include, then restore the file on the other PC with your backup password."],
];

export default function FeatureFAQ({ compact = false }: { compact?: boolean }) {
  return (
    <section id="faq" className={`container-page ${styles.section} ${compact ? styles.compact : ""}`} aria-labelledby="faq-title">
      <h2 id="faq-title" data-reveal>Questions, answered.</h2>
      <div className={styles.list}>
        {questions.map(([question, answer], index) => (
          <details key={question} data-reveal style={{ "--delay": `${index * 0.04}s` } as CSSProperties}>
            <summary>
              {question}
              <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
                <path d="M4 12h16M12 4v16" />
              </svg>
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
