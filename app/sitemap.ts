import { posts, postPath } from "@/content/posts";
import type { MetadataRoute } from "next";
import { guides, guideUrl } from "@/content/guides";
import { absolute } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/download", "/features", "/security", "/privacy", "/blog", ...posts.map(postPath), "/release-notes", ...guides.map(g => guideUrl(g.slug))];
  return paths.map(path => ({ url: absolute(path) }));
}
