import Link from "next/link";
import css from "../blog.module.css";
import Progress from "../Progress";
import { notFound } from "next/navigation";
import { posts, postPath, displayDate } from "@/content/posts";
import { guides, guideUrl } from "@/content/guides";
import { absolute, pageMetadata } from "@/lib/seo";
import PostCover from "../PostCover";
import { postImage } from "@/lib/post-image";
import StructuredData from "@/components/StructuredData";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

async function current({ params }: Props) {
  const { slug } = await params;
  return posts.find(p => p.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const post = await current(props);
  return pageMetadata(postPath(post), post.title + " - MicroBrowser Blog", post.description, post);
}

export default async function Article(props: Props) {
  const post = await current(props);
  const url = absolute(postPath(post));
  const publisher = { "@type": "Organization", name: "MicroBrowser", url: absolute("/") };
  const guide = guides.find(g => g.slug === post.guide);
  return (
    <>
      <StructuredData data={{ "@type": "BlogPosting", headline: post.title, description: post.description,
        datePublished: post.date, mainEntityOfPage: url, url, author: publisher, publisher,
        image: absolute(postImage(post.image)), articleSection: post.category }} />
      <aside className={css.rail}>
        <Link className={css.kicker} href="/blog">← ALL POSTS</Link>
        <h2>{post.title}</h2>
        <p>{post.description}</p>
        <div className={css.meta + " mt-5"}>MicroBrowser · <time dateTime={post.date}>{displayDate(post.date)}</time></div>
        <div className={css.tags}>{post.category}</div>
      </aside>
      <article className={css.story}>
        <Progress headings={post.sections.map(([heading]) => heading)} />
        <h1>{post.title}</h1>
        <p>{post.description}</p>
        {guide ? <Link className={css.note} href={guideUrl(guide.slug)}>
          <svg width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" fill="none" aria-hidden="true"><circle cx="9" cy="9" r="8"/><path d="M9 8v5M9 5v1" strokeWidth="2"/></svg>
          Read the guide to {guide.title.toLowerCase()} →
        </Link> : <Link className={css.note} href={"/features#" + post.guide}>Explore related features →</Link>}
        {post.sections.map(([heading, ...paragraphs], i) => (
          <section key={heading} id={"section-" + (i+1)}>
            <h2>{heading}</h2>
            {paragraphs.map(text => <p key={text}>{text}</p>)}
            {i === 0 && <figure className={css.cover}>
              <PostCover name={post.image} sizes="(max-width:850px) 94vw, (max-width:1600px) 60vw, 940px"/>
            </figure>}
          </section>
        ))}
        <nav aria-label="More posts" className={css.more}>
          <div className={css.rule}>More posts</div>
          {posts.filter(other => other !== post).slice(0, 2).map(other => (
            <Link key={other.slug} href={postPath(other)}>{other.title}<span aria-hidden="true">→</span></Link>
          ))}
        </nav>
      </article>
    </>
  );
}
