import { renderOg, ogSize } from "@/lib/og";
import { getPost, getSlugs } from "@/lib/posts";

// A preview image per blog post, built at build time from its own title.
export const alt = "Blog post by Toufik Gouri";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getSlugs("blog").map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost("blog", slug);
  return renderOg({ eyebrow: "Blog", title: post?.title ?? "Blog", footer: "Frontend Developer" });
}
