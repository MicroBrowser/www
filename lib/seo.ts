import { postImage } from "./post-image";
import type { Metadata } from "next";

export const site = new URL(process.env.SITE_URL || "https://microbrowser.vercel.app");
export const absolute = (path: string) => new URL(path, site).href;

export function pageMetadata(path: string, title: string, description: string, article?: { image: string; date: string; category: string }): Metadata {
  const image = article ? {
    url: absolute(postImage(article.image)), alt: title,
  } : { url: absolute("/social.jpg"), width: 1200, height: 630, alt: "MicroBrowser for Windows with vertical tabs and the Work space open" };
  return {
    title, description,
    alternates: { canonical: absolute(path), types: { "application/rss+xml": absolute("/blog/feed.xml") } },
    openGraph: { ...(article ? { type: "article" as const, publishedTime: article.date, section: article.category } : { type: "website" as const }),
      siteName: "MicroBrowser", url: absolute(path), title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
