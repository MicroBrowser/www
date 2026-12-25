import Image from "next/image";
import type { CSSProperties } from "react";
import Link from "next/link";
import styles from "./FeatureGrid.module.css";

const features = [
  ["Spaces", "Keep work tabs and personal projects in separate sidebars, each with its own pins and colors.", "tabs"],
  ["Split view", "Compare two pages in one window. Drag the divider or stack the pages vertically.", "split-view"],
  ["Peek", "Shift-click a link to preview it. Press Esc to return to your place on the page.", "page-tools"],
  ["Site customization", "Hide a banner, move a section or write custom CSS. Micro remembers the layout when you return.", "page-tools"],
  ["Ad and tracker blocking", "Block requests to known ad and tracker domains by default, with exceptions for sites you trust.", "privacy"],
  ["Floating video", "Keep a video in a small player while you read or work in another tab.", "page-tools"],
  ["Tab sleep", "Free up memory from idle pages while your music, edited forms and split views stay active.", "performance"],
  ["Profiles", "Use separate sign-ins, bookmarks and browsing histories for work and home.", "profiles"],
  ["Companion", "Choose from 15 companions that can walk across your desktop. Click yours to start a search.", "pets"],
] as const;

function Artwork({ title }: { title: typeof features[number][0] }) {
  switch (title) {
    case "Spaces":
    case "Profiles": {
      const profiles = title === "Profiles";
      return <div className={styles.rows}>
        {(profiles ? ["Personal", "Work", "Add profile"] : ["Work", "Travel", "Everyday"]).map((item, i) =>
          <div key={item}><i style={{ background: ["#7465c9","#327f80","#a95731"][i] }}>{item === "Add profile" ? "+" : item[0]}</i>{item}
            <span>{profiles ? (i === 0 ? "Active" : "") : ["6 tabs","4 tabs","8 tabs"][i]}</span>
          </div>
        )}
      </div>;
    }
    case "Split view":
    case "Tab sleep":
    case "Ad and tracker blocking": {
      const src = title === "Split view" ? "demo/split" : title === "Tab sleep" ? "previews/performance" : "demo/setting-ads";
      return <Image className={styles.shot} src={"/" + src + "-dark.webp"} alt="" width={720} height={450} unoptimized />;
    }
    case "Companion":
      return <div className={styles.friends}>{["Rusty","Maple","Mochi"].map(name =>
        <Image key={name} src={"/demo/"+name+".svg"} alt="" width={96} height={96} unoptimized />
      )}</div>;
    case "Site customization":
      return <div className={styles.edit}>
        <strong>Northbound</strong>
        <div>Get the Sunday letter <span>×</span></div>
        <b>The lakeside trail</b>
      </div>;
    case "Peek":
    case "Floating video":
      return <div className={styles.page}>
        <Image src={title === "Peek" ? "/demo/guide.webp" : "/demo/trail.webp"} alt="" fill unoptimized />
        {title === "Peek" ? <Image className={styles.overlay} src="/demo/trail.webp" alt="" width={440} height={320} unoptimized /> :
          <span className={styles.video}><span aria-hidden="true" className="rounded-full bg-black/60 px-3 py-1 text-white">▶</span></span>}
      </div>;
  }
}

export default function FeatureGrid() {
  return (
    <section id="features" className="mx-auto max-w-[1240px] px-5" aria-labelledby="features-heading">
      <h2 id="features-heading" data-reveal className="h2-display mb-10">Browser features</h2>
      <div className={styles.grid}>
        {features.map(([title, description, guide], index) => (
          <Link key={title} href={"/docs/" + guide} data-reveal="fade" style={{ "--delay": (index % 3) * .08 + "s" } as CSSProperties}>
            <div className={styles.art} aria-hidden="true"><Artwork title={title} /></div>
            <div className={styles.text}><h3>{title}</h3><p>{description}</p></div>
          </Link>
        ))}
      </div>
      <Link href="/features" className={styles.all}>Explore all features <span aria-hidden="true">→</span></Link>
    </section>
  );
}
