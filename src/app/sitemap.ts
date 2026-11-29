import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/posts";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [work, blog] = await Promise.all([getPosts("work"), getPosts("blog")]);
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    ...work.map((p) => ({ url: `${site.url}/work/${p.slug}`, lastModified: p.date, priority: 0.8 })),
    { url: `${site.url}/blog`, changeFrequency: "monthly", priority: 0.5 },
    ...blog.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.date, priority: 0.6 })),
    { url: `${site.url}/uses`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
