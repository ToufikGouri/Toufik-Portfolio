import type { Metadata } from "next";
import Link from "next/link";
import { getOutline, getPosts } from "@/lib/posts";
import { formatDate } from "@/lib/utils";
import { Reveal } from "@/components/reveal";
import { r } from "@/lib/reveal";
import { ContactCta } from "@/components/contact-cta";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Blog",
  description: "Guides, ideas and lessons learned, on frontend, AI and anything else worth writing down.",
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/feed.xml" } },
  openGraph: { type: "website", url: "/blog", title: "Blog", description: "Guides, ideas and lessons learned, on frontend, AI and anything else worth writing down." },
};

const at = (i: number) => ({ "--i": i }) as React.CSSProperties;

/**
 * Every post, newest first, grouped by year: the year sits in the left column
 * (like the labels on /uses), the posts are rows on the right (like the Work list).
 * Adding a post is just adding an .mdx file to src/content/blog.
 * The RSS feed (/feed.xml) is announced in the page head for feed readers, not shown as a link.
 */
export default async function BlogIndex() {
  const posts = (await getPosts("blog")).map((p) => ({ ...p, minutes: getOutline("blog", p.slug).minutes }));
  // Newest first already, so years come out newest first too.
  const years = new Map<string, typeof posts>();
  for (const p of posts) {
    const year = p.date.slice(0, 4);
    years.set(year, [...(years.get(year) ?? []), p]);
  }

  return (
    <>
      <div className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_75%_10%,var(--glow),transparent_70%)]"
        />
        <header className="relative mx-auto max-w-[64rem] px-5 pt-32 pb-4 sm:px-10 sm:pt-40">
          <Link
            href="/"
            className="load-rise group eyebrow inline-flex min-h-11 items-center gap-2 transition-colors duration-200 hover:text-foreground"
          >
            <span aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-x-0.5">
              ←
            </span>
            Home
          </Link>
          <p className="load-rise eyebrow mt-8" style={at(1)}>
            Blog
          </p>
          <h1 className="load-name mt-5 font-serif text-step-5 leading-[0.95] tracking-[-0.025em]">
            Things worth <em className="text-brand-text">sharing.</em>
          </h1>
          <p className="load-rise mt-8 max-w-[46ch] text-step-1 leading-[1.45] tracking-[-0.017em] text-muted" style={at(2)}>
            Guides, ideas and lessons learned, on frontend, AI and anything else worth writing down.
          </p>
        </header>
      </div>

      <div className="mx-auto mt-14 flex max-w-[64rem] flex-col gap-12 px-5 sm:px-10 lg:mt-20 lg:gap-16">
        {posts.length === 0 && <p className="text-muted">The first post is on its way.</p>}

        {[...years].map(([year, yearPosts]) => (
          <Reveal
            key={year}
            as="section"
            threshold={0.1}
            aria-labelledby={`blog-${year}`}
            className="grid gap-4 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14"
          >
            <h2
              id={`blog-${year}`}
              className="eyebrow flex items-baseline justify-between border-t border-border pt-5 tabular-nums lg:sticky lg:top-28 lg:self-start"
              {...r(0)}
            >
              {year}
              <span className="text-muted" aria-hidden="true">
                {String(yearPosts.length).padStart(2, "0")}
              </span>
            </h2>
            <ol className="dim-list border-b border-border">
              {yearPosts.map((post, i) => (
                <li key={post.slug} className="dim-row border-t border-border transition-opacity duration-300">
                  <Link href={`/blog/${post.slug}`} className="group block py-7 sm:py-8" {...r(i + 1)}>
                    <span className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                      <span className="max-w-[28ch] text-step-2 leading-[1.2] tracking-[-0.02em] transition-colors duration-300 group-hover:text-brand-text group-focus-visible:text-brand-text">
                        {post.title}
                      </span>
                      <span className="order-first flex shrink-0 items-center gap-3 font-mono text-[0.75rem] text-muted tabular-nums sm:order-none">
                        <time dateTime={post.date}>{formatDate(post.date)}</time>
                        <span aria-hidden="true">·</span>
                        <span>{post.minutes} min</span>
                      </span>
                    </span>
                    <span className="mt-3 flex items-end justify-between gap-6">
                      <span className="max-w-[52ch] text-[0.9375rem] leading-relaxed text-muted">
                        {post.description}
                      </span>
                      <span
                        aria-hidden="true"
                        className="hidden text-muted transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:text-brand-text sm:inline"
                      >
                        →
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </Reveal>
        ))}
      </div>

      <ContactCta className="mx-auto mt-32 max-w-[64rem] px-5 sm:px-10" />

      <SiteFooter />
    </>
  );
}
