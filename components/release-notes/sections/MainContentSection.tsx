import Image from "next/image";
import Link from "next/link";
import TabDemo from "./TabDemo";
import css from "./Changelog.module.css";

const updates = [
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
    title: "Notes, Tasks and Time and Focus",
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
      <section aria-labelledby="issue" className="mx-auto max-w-[1120px] pb-24 pt-28 text-ink md:pt-40">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs uppercase tracking-[.14em]">What’s new in Micro · <time dateTime={updates[0].date}>{format.format(new Date(updates[0].date))}</time></p>
          <h1 id="issue" className="mt-7 font-serif text-[clamp(3.5rem,8vw,7.25rem)] leading-[.98] tracking-[-.045em]">Keep your place</h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink/75">Scroll through a week’s worth of research without losing your inbox. Pinned tabs now stay put across all three tab layouts.</p>
          <a className="mt-6 inline-block rounded-full border border-ink/20 px-5 py-2 text-sm hover:bg-ink/5" href="#changelog">Windows development changelog ↓</a>
        </div>
        <TabDemo />
        <div className="mt-10 grid gap-5 md:grid-cols-2 md:gap-16">
          <h2 className="font-serif text-5xl tracking-tight md:text-6xl">Room for one more</h2>
          <div className="text-lg leading-relaxed text-ink/75">
            <p>Right-click a tab and choose Pin. When you have regular tabs open, pins share up to 40% of the strip. A faded edge tells you when there’s more to see. Scroll over the pins to browse them separately.</p>
            <Link className="mt-4 inline-block text-accent" href="/docs/tabs">Explore tab layouts →</Link>
          </div>
        </div>
        {[
          ["pets", "A little company", "Pick a companion, preview its reactions and let it roam your desktop. All 13 pets are bundled with Micro and stay off until you choose one.", "/docs/pets", "Meet the pets"],
          ["voice", "Search with a word", "Click the microphone, dictate a search and check the text before sending it. You can choose which search providers your companion uses.", "/docs/pets", "Set up voice search"],
          ["quiet", "Let sites choose their colors", "When darkening is on, Micro asks a site for its own dark theme first. Open Site controls to keep the original colors or change how Micro handles a particular site.", "/docs/privacy", "Explore site controls"],
        ].map(([art, title, body, href, label], index) => (
          <section key={art} className="mt-20 grid items-center gap-8 md:mt-32 md:grid-cols-2 md:gap-16">
            <Image src={"/stories/" + art + ".svg"} alt="" width={1000} height={550} className={"w-full rounded-2xl " + (index % 2 ? "md:order-last" : "")} />
            <div>
              <h2 className="font-serif text-5xl tracking-tight">{title}</h2>
              <p className="mt-4 leading-relaxed text-ink/75">{body}</p>
              <Link href={href} className="mt-4 inline-block text-accent">{label} →</Link>
            </div>
          </section>
        ))}
      </section>
      <div id="changelog" className="mx-auto grid max-w-[1120px] scroll-mt-16 items-start gap-10 border-t border-border py-16 md:grid-cols-[1fr_2fr]">
        <aside className="space-y-5 md:sticky md:top-28">
          <span className="flex items-center gap-2 text-sm text-accent">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
              <path d="M3 5v5h5M3 10a9 9 0 1 1 1 7M12 7v5l3 2" />
            </svg>Changelog
          </span>
          <h2 className="font-serif text-5xl tracking-tight">Development history</h2>
          <p>Follow the Windows development build. The public installer is coming soon.</p>
          <div className="text-sm text-ink/70">Latest update <time dateTime={updates[0].date}>{format.format(new Date(updates[0].date))}</time></div>
          <div className="flex gap-4 text-sm text-accent"><Link href="/docs">Documentation ↗</Link><Link href="/blog">Blog ↗</Link></div>
        </aside>
        <section className="min-w-0" aria-label="Windows development updates">
          <div className="border-b border-border pb-4 font-medium">Windows updates</div>
          {updates.map(update => (
            <article key={update.date} id={"update-" + update.date} className={css.entry}>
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
