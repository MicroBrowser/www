import FeatureNav from "./FeatureNav";
import Link from "next/link";
import { posts, postPath } from "@/content/posts";
import { groups } from "@/content/features";
import FeatureFAQ from "@/components/home/sections/FeatureFAQ";
import { pageMetadata } from "@/lib/seo";
import layout from "../blog/blog.module.css";
import styles from "./features.module.css";

export const metadata = pageMetadata("/features", "All features - MicroBrowser for Windows",
  "Keep project tabs together, compare pages side by side and take notes beside your sources. Explore MicroBrowser’s features for Windows.");

export default function Features() {
  return (
    <main id="main" className="mx-auto w-full max-w-[var(--site-width)] flex-1 px-4 md:px-8 xl:px-14">
      <div className={layout.frame}>
        <aside className={layout.rail + " " + styles.index}>
          <Link href="/#features" className={layout.kicker}>← MicroBrowser for Windows</Link>
          <h1>All features</h1>
          <p>Keep each project in its own space. Compare two pages, take notes beside a source and come back to the same tabs tomorrow.</p>
          <FeatureNav entries={[...groups.map(({id,title}): [string,string] => [id,title]), ["faq", "Frequently asked questions"]]} />
        </aside>
        <div className={layout.feed}>
          <div className={layout.rule}>Feature guide</div>
          {groups.map(({id,title,items,guide},index) => (
            <section id={id} key={id} className={styles.group}>
              <div className={styles.heading}>
                <span aria-hidden="true">{String(index + 1).padStart(2,"0")}</span>
                <h2>{title}</h2>
                {guide && <Link aria-label={"Guide to "+title} href={"/docs/"+guide}>Read guide ↗</Link>}
              </div>
              <dl>
                {items.map(([name,detail]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{detail}</dd>
                  </div>
                ))}
              </dl>
              {posts.filter(post => post.guide === (guide ?? id)).map(post => (
                <Link key={post.slug} href={postPath(post)} className={styles.related}>{post.title} →</Link>
              ))}
            </section>
          ))}
          <FeatureFAQ />
        </div>
      </div>
    </main>
  );
}
