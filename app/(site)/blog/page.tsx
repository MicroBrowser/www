import Link from "next/link";
import { posts, postPath, displayDate } from "@/content/posts";
import { absolute, pageMetadata } from "@/lib/seo";
import PostCover from "./PostCover";
import StructuredData from "@/components/StructuredData";
import css from "./blog.module.css";

export const metadata = pageMetadata("/blog", "MicroBrowser Blog - Windows browser tips and workflows",
  "Explore browser pets, voice search, tab workflows and engineering experiments in MicroBrowser for Windows.");

export default function Blog() {
  return (
    <>
      <StructuredData data={{ "@type": "Blog", name: "MicroBrowser Blog", url: absolute("/blog"),
        blogPost: posts.map(post => ({ "@type": "BlogPosting", headline: post.title, url: absolute(postPath(post)) })) }} />
      <aside className={css.rail}>
        <span className={css.kicker}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true"><rect x="2" y="2" width="12" height="12" rx="1"/><path d="M5 5h6M5 8h6M5 11h4"/></svg>Blog
        </span>
        <h1>Browser tips and project updates</h1>
        <p>Explore everyday ways to use Micro and see how we’re building it for Windows.</p>
        <div className={css.links}>
          <a href="https://github.com/MicroBrowser">GitHub ↗</a>
          <a href="/blog/feed.xml"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 3a14 14 0 0 1 14 14M3 9a8 8 0 0 1 8 8M3 17h.1"/></svg>RSS</a>
        </div>
        <div className={css.count}>Posts <span>{posts.length}</span></div>
      </aside>
      <section className={css.feed} aria-label="Blog posts">
        <div className={css.rule}>Latest posts</div>
        {posts.map((post, i) => (
          <article key={post.slug}>
            <Link href={postPath(post)} className={css.row}>
              <div className={css.cover}><PostCover name={post.image} priority={i === 0} sizes="(max-width:600px) 95vw, (max-width:1600px) 21vw, 300px" /></div>
              <div>
                <h2>{post.title}</h2>
                <p>{post.description}</p>
                <div className={css.meta}>MicroBrowser · <time dateTime={post.date}>{displayDate(post.date)}</time></div>
                <div className={css.tags}>#{post.category.toLowerCase().replaceAll(" ", "-")} #{post.guide}</div>
              </div>
              <span className={css.arrow} aria-hidden="true">→</span>
            </Link>
          </article>
        ))}
      </section>
    </>
  );
}
