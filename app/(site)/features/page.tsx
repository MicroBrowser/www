import FeatureDemo from "@/components/home/sections/FeatureDemo";
import Highlights from "@/components/home/sections/Highlights";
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
          <h1>All features</h1>
          <p>Explore the Windows development build. Compare pages, organize a project or try an optional desktop companion.</p>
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
              {id === "pages" && <div className="mx-auto max-w-lg"><Highlights video /></div>}
              {(id === "tabs" || id === "pets") && <div className="relative mx-auto aspect-[1.82] max-w-lg overflow-hidden rounded-xl [container-type:inline-size]">
                <FeatureDemo name={id} />
              </div>}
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
