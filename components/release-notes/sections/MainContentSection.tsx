import { windowsRelease } from "@/content/windows-release";
import Link from "next/link";
import layout from "@/app/(site)/blog/blog.module.css";
import css from "./Changelog.module.css";

const updates = [
  {
    date: "2026-12-24",
    title: "Find open tabs across spaces and organize notes in folders",
    features: [
      "Press Ctrl+Shift+A to search open tabs by title, address or space. Use Ctrl+1 through Ctrl+8 for the first eight tabs and Ctrl+9 for the last.",
      "Create folders inside Notes, move a note between projects and filter by tag or status. Saved notes in encrypted backups include the folder structure.",
      "Choose when to confirm a close in Settings → General. Don’t ask me again changes only the warning you confirm."
    ],
    more: [
      "Reorder toolbar buttons, import a local font and schedule Night light in Appearance.",
      "Set a daily focus target and adjust breaks. Reading counts unless you enable idle detection on Windows.",
      "Try Smart top tabs, automatic Picture in Picture and optional clean-up in Settings → Tabs. Review downloads by file type or date."
    ],
    fixes: [
      "Dropping one split tab onto its partner swaps both the tabs and their pages.",
      "Cancel keeps your close warning enabled. A repeated window close request keeps a single dialog open."
    ],
    guide: "/docs/tabs",
    label: "Find and organize tabs"
  },
  {
    "date": "2026-12-23",
    "title": "Pinned tabs, site colors and optional companions",
    "features": [
      "Scroll pinned tabs independently in horizontal and vertical layouts. Faded edges show when more pins are available.",
      "Choose how Micro handles dark mode for each website from Site controls.",
      "Try 13 bundled pets in Settings → Pets. Preview reactions, pick a body style and move a companion to the Windows desktop.",
      "Choose search providers, type a query or dictate locally. Review the text before sending it. Wake phrase listening is optional and session-only."
    ],
    "more": [
      "Edit four companion shortcuts and manage recent and frequent searches independently.",
      "Keep the pet still or turn it off. Pets are disabled by default."
    ],
    "fixes": [
      "Micro skips redundant shell resize requests and leaves webpage scrollbar painting to the browser runtime.",
      "Tab selection updates immediately while hover transitions respect reduced motion."
    ],
    "guide": "/docs/pets",
    "label": "Choose a companion"
  },
  {
    date: "2026-12-22",
    title: "Choose what moves to your next PC",
    features: [
      "Protect a .micro backup with a password. Choose one profile or all profiles, then pick which of seven data categories to include.",
      "Bring saved Markdown notes and their pins along with your tasks, tabs and settings. Drafts and recently deleted notes stay on the original PC.",
      "Import bookmarks from HTML and history from CSV, or restore selected profiles from an encrypted file."
    ],
    more: [
      "Choose a separate window palette for each space, set the interface font size and try four new offline wallpapers.",
      "Use the interface in Arabic, Hindi, Dutch or Polish. Micro now offers 18 interface languages."
    ],
    fixes: [
      "Sleeping tabs regain their site icons when you switch profiles.",
      "Space labels are easier to distinguish from profile names."
    ],
    guide: "/docs/backup", label: "Back up and restore Micro",
  },
  {
    date: "2026-12-21",
    title: "Notes, Tasks and Time",
    features: [
      "Write Markdown beside a page with Ctrl+Shift+E. Capture a source link, dock Notes on the left or float the editor over another tab.",
      "Open Tasks with Ctrl+Shift+K. Organize lists and boards, schedule tasks, mark blocked work and see what’s due on a new tab.",
      "Review time and site visits with Ctrl+Shift+F. Set a daily goal, repeat focus rounds with breaks and block distracting sites during a round.",
      "Switch local profiles in the same window. Keep accounts, tabs and history separate while sharing language and shortcut preferences."
    ],
    more: [
      "Import bookmarks and recent history from an installed Windows browser.",
      "Choose whether Micro starts at Windows sign-in and set the page that Alt+Home opens."
    ],
    fixes: [
      "Switching Notes views keeps the editor focused.",
      "Crowded tab strips keep the active tab in view."
    ],
    guide: "/docs/notes", label: "Take notes beside a page",
  },
  {
    date: "2026-12-20",
    title: "Spaces, search and tab sleep",
    features: [
      "Pin sites in a space and give each space a color. Tab groups now show open and closed folder icons.",
      "Press Tab to complete an address suggestion, or Shift-click a link to preview it.",
      "Search your history, bookmarks and downloads from their own pages.",
    ],
    more: [
      "Toggle private browsing with Ctrl+Shift+N, mute individual tabs and float a supported video across tabs with Ctrl+Shift+P.",
      "Choose how many recent tabs stay awake in Performance settings. Micro can keep up to 64 live pages on Windows.",
      "Drag tabs into split view and keep both pages visible as you move the divider.",
      "The daily count of blocked requests now survives restarts. You can also hide cookie banners.",
      "Customize site searches, keyboard shortcuts and the clock on your new tab page.",
    ],
    fixes: [
      "Sleeping tabs keep their navigation history.",
      "Refused connections now show Micro’s error page.",
      "Pinned tabs use the same selection behavior as regular tabs.",
    ],
    guide: "/docs/performance", label: "How tab sleep works",
  },
  {
    date: "2026-12-19",
    title: "Two pages in one window",
    features: [
      "Select two tabs to open them side by side in split view.",
      "Resize the vertical sidebar to give page titles more room.",
      "Continue with your previous tab session when you reopen Micro.",
    ],
    more: [],
    fixes: [
      "The toolbar follows the focused pane when you switch between pages in a split.",
      "Restoring a session keeps the previously active tab selected.",
    ],
    guide: "/docs/split-view", label: "Set up split view",
  },
  {
    date: "2026-12-17",
    title: "A more compact window",
    features: [
      "The Windows title bar takes up less space, leaving more room for the page.",
      "Updated the tab controls and settings layout.",
    ],
    more: [],
    fixes: ["Adjusted the spacing of the navigation controls in the toolbar."],
    guide: "/docs/tabs", label: "Explore tab controls",
  },
];

const format = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

export default function MainContentSection() {
  return (
    <main id="main" className="mx-auto w-full max-w-[var(--site-width)] flex-1 px-4 md:px-8 xl:px-14">
      <div className={layout.frame}>
        <aside className={layout.rail}>
          <span className={layout.kicker}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
              <path d="M3 5v5h5M3 10a9 9 0 1 1 1 7M12 7v5l3 2" />
            </svg>Changelog
          </span>
          <h1>What’s new</h1>
          <p>Micro {windowsRelease.version} is available for Windows x64. Open Settings → About → Check for updates to update.</p>
          <div className={layout.count}>Latest release <time dateTime={windowsRelease.date}>{format.format(new Date(windowsRelease.date))}</time></div>
          <div className={layout.links}><Link href="/docs">Documentation ↗</Link><Link href="/blog">Blog ↗</Link></div>
        </aside>
        <section id="changelog" className={layout.feed} aria-label="Windows development updates">
          <div className={layout.rule}>Windows updates</div>
          <article id="v0-2-0" className={"scroll-mt-24 " + layout.entry + " " + css.entry}>
            <time dateTime={windowsRelease.date}>{format.format(new Date(windowsRelease.date))}</time>
            <h2><a href="#v0-2-0">Micro {windowsRelease.version} for Windows x64</a></h2>
            <p>Make each space easier to recognize and capture just the part of a page you need.</p>
            <ul>
              <li>Upload a space icon, choose a symbol or leave it blank. Set a browser palette and override it per space.</li>
              <li>Press Ctrl+Alt+E to select and resize a region before saving a capture. Drag files from Windows onto websites that accept uploads.</li>
              <li>Move or hide the focus timer. Choose up to three of 27 companions to follow your cursor together.</li>
              <li>Zoom feedback stays out of the title bar. Error pages explain whether a connection timed out, an address could not be found or the browser is offline.</li>
              <li>Find email and GitHub support in Help. The automatic update switch saves your preference without starting an immediate download.</li>
            </ul>
            <p><a className="underline underline-offset-4" href={windowsRelease.installer}>Download the {windowsRelease.downloadMB} MB installer</a>. Micro uses {windowsRelease.installedMB} MB on disk, excluding WebView2 and profile data. The installer has no Windows publisher signature. <Link href="/docs#get-micro">Verify the download</Link> before opening it.</p>
            <a className={css.guide} href={windowsRelease.installer.replace(/[^/]+$/, "SHA256SUMS")}>Installer checksums</a>
          </article>
          <article id="v0-1-3" className={"scroll-mt-24 " + layout.entry + " " + css.entry}>
            <time dateTime={"2026-12-26"}>{format.format(new Date("2026-12-26"))}</time>
            <h2><a href="#v0-1-3">Micro 0.1.3 for Windows x64</a></h2>
            <p>Moving to another PC? Choose Micro during setup to bring your data with you.</p>
            <h3>New tabs and toolbar</h3>
            <ul>
              <li>A cloud wallpaper replaces the four built-in images. Your own images, solid colors and saved theme choices stay in place. The wordmark above search and its setting are gone.</li>
              <li>In Settings → Appearance, look for the highlighted tip under Toolbar buttons. Click a button to show or hide it.</li>
            </ul>
            <h3>Restore a Micro backup</h3>
            <ul>
              <li>Unlock a .micro file with your backup password. Choose one or all profiles and review site changes. Restored profiles appear in the profile menu.</li>
              <li>To add data to your current profile, import bookmarks (HTML) and history (CSV) separately or together.</li>
            </ul>
            <h3>Import from another browser</h3>
            <ul>
              <li>Choose bookmarks and history separately. History stays optional even if the profile has no bookmarks.</li>
              <li>Follow progress while Micro reads the profile. If it takes too long, close the other browser and retry or choose Start fresh.</li>
              <li>After importing, Micro shows the results on the layout screen. See <Link href="/docs/import">the import guide</Link>.</li>
            </ul>
          </article>
          <article id="v0-1-2" className={"scroll-mt-24 " + layout.entry + " " + css.entry}>
            <time dateTime="2026-12-26">{format.format(new Date("2026-12-26"))}</time>
            <h2><a href="#v0-1-2">Micro 0.1.2 for Windows x64</a></h2>
            <p>Drag a tab to the top of the sidebar to pin it. This works even when you have no pinned tabs yet.</p>
            <h3>Tabs and setup</h3>
            <ul>
              <li>Clear closes loose tabs without asking. Pinned tabs, folders and split views stay in place.</li>
              <li>Switch layouts more smoothly. Folders now have more room below pinned tabs.</li>
              <li>Choose a browser profile during setup, import bookmarks and optional recent history, then review the results. See <Link href="/docs/import">how to import</Link>.</li>
            </ul>
            <h3>Downloads and updates</h3>
            <ul>
              <li>Follow download progress in the toolbar and Library. Site icons help you find files.</li>
              <li>Turn on Update automatically in Settings → About to check now, at startup and daily. Micro downloads the update, verifies it and installs it when you close the browser.</li>
            </ul>
            <p><a className="underline underline-offset-4" href="https://github.com/MicroBrowser/Micro/releases/download/v0.1.2/Micro-Windows-x64-setup.exe">Download the 10.70 MB installer</a>. Micro uses 17.14 MB on disk, excluding WebView2 and profile data. The installer has no Windows publisher signature. <Link href="/docs#get-micro">Verify the download</Link> before opening it.</p>
            <a className={css.guide} href="https://github.com/MicroBrowser/Micro/releases/download/v0.1.2/SHA256SUMS">Installer checksums</a>
          </article>
          <article id="v0-1-1" className={"scroll-mt-24 " + layout.entry + " " + css.entry}>
            <time dateTime="2026-12-26">{format.format(new Date("2026-12-26"))}</time>
            <h2><a href="#v0-1-1">Micro 0.1.1 for Windows x64</a></h2>
            <p>Sign-in windows can now send a reply to the page that opened them. Keep that page open while you choose an account.</p>
            <h3>Popup permissions</h3>
            <ul>
              <li>An orange dot on Site controls beside the address bar means a popup was blocked. For a trusted site, choose Permissions → Automatic popups → Allow and try again.</li>
              <li>Review exceptions in Settings → Privacy. Private tabs ignore saved exceptions. See <Link href="/docs/sign-in">sign-in help</Link>.</li>
            </ul>
            <h3>Privacy and sidebar fixes</h3>
            <ul>
              <li>Filter the list in Manage site data and remove several sites at once. Each privacy panel shows its own progress and results.</li>
              <li>Site controls stay open while cookies load. The space selector lines up with the address bar, the resize line stays hidden on hover and the divider leaves room for Clear.</li>
            </ul>
            <p><a className="underline underline-offset-4" href="https://github.com/MicroBrowser/Micro/releases/download/v0.1.1/Micro-Windows-x64-setup.exe">Download the 10.70 MB installer</a>. Micro uses 17.14 MB on disk, excluding WebView2 and profile data. The installer has no Windows publisher signature. <Link href="/docs#get-micro">Verify the download</Link> before opening it.</p>
            <a className={css.guide} href="https://github.com/MicroBrowser/Micro/releases/download/v0.1.1/SHA256SUMS">Installer checksums</a>
          </article>
          <article id="v0-1-0" className={"scroll-mt-24 " + layout.entry + " " + css.entry}>
            <time dateTime="2026-12-25">December 25, 2026</time>
            <h2><a href="#v0-1-0">Micro 0.1.0 for Windows x64</a></h2>
            <p>Our first Windows preview brings Spaces, split views, profiles, notes and tasks together in one browser.</p>
            <h3>Getting started</h3>
            <ul>
              <li>Bring bookmarks and recent history from a <Link href="/docs/import">supported browser</Link> during setup or later in Settings → Backup &amp; transfer.</li>
              <li>Open Settings → About and select Upgrade to check for signed updates. Turn on Update automatically for daily checks starting next launch. Updates install when you close Micro.</li>
            </ul>
            <h3>Interface fixes</h3>
            <ul>
              <li>Frosted and Liquid Glass stay visible while a new page or Settings loads.</li>
              <li>The Spaces button highlights on hover. On a new tab, Add moves down when the window controls appear.</li>
              <li>The zoom indicator disappears when you return to your default zoom level.</li>
            </ul>
            <h3>Installation</h3>
            <p><a className="underline underline-offset-4" href="https://github.com/MicroBrowser/Micro/releases/download/v0.1.0/Micro-Windows-x64-setup.exe">Download the 10.69 MB installer</a> and run it under your Windows account. The installer has no Windows publisher signature, so SmartScreen may show a warning. <a className="underline underline-offset-4" href="/docs#get-micro">Verify and install Micro</a>.</p>
            <a className={css.guide} href="https://github.com/MicroBrowser/Micro/releases/download/v0.1.0/SHA256SUMS">Installer checksums</a>
          </article>
          {updates.map(update => (
            <article key={update.date} id={"update-" + update.date} className={layout.entry + " " + css.entry}>
              <time dateTime={update.date}>{format.format(new Date(update.date))}</time>
              <h2><a href={"#update-" + update.date}>{update.title}</a></h2>
              <h3>Features</h3>
              <ul>{update.features.map(line => <li key={line}>{line}</li>)}</ul>
              {!!update.more.length && <details>
                <summary><span>Show more changes</span><span>Show fewer changes</span></summary>
                <ul>{update.more.map(line => <li key={line}>{line}</li>)}</ul>
              </details>}
              <h3>Fixes</h3>
              <ul>{update.fixes.map(line => <li key={line}>{line}</li>)}</ul>
              <Link className={css.guide} href={update.guide}>{update.label} →</Link>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
