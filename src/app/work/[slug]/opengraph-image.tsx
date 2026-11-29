import { renderOg, ogSize } from "@/lib/og";
import { getPost, getSlugs } from "@/lib/posts";
import { work } from "@/lib/site";

// A preview image per case study, built at build time from its own title.
export const alt = "Case study by Toufik Gouri";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getSlugs("work").map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost("work", slug);
  const company = work.find((w) => w.slug === slug)?.company ?? "Personal project";
  return renderOg({
    eyebrow: `Case study · ${company}`,
    title: post?.title ?? "Case study",
    footer: "Frontend Developer",
  });
}
