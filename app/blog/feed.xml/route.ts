import { posts, postPath } from "@/content/posts";
import { absolute } from "@/lib/seo";

export const dynamic = "force-static";

function escapeXml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export function GET() {
  const items = posts.map(post => {
    const url = escapeXml(absolute(postPath(post)));
    return `<item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link><guid>${url}</guid>
      <description>${escapeXml(post.description)}</description>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
    </item>`;
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
    <rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
      <title>MicroBrowser Blog</title><link>${absolute("/blog")}</link>
      <description>Tips and workflows for MicroBrowser on Windows.</description>
      <atom:link href="${absolute("/blog/feed.xml")}" rel="self" type="application/rss+xml"/>
      ${items.join("\n")}
    </channel></rss>`, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
