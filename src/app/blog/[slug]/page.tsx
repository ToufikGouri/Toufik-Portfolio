import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getOutline, getPost, getSlugs } from "@/lib/posts";
import { site } from "@/lib/site";
import { formatDate } from "@/lib/utils";
import { JsonLd } from "@/components/json-ld";
import { ContactCta } from "@/components/contact-cta";
import { SiteFooter } from "@/components/site-footer";

// Every post is prerendered from generateStaticParams, so navigating here
// waits for the finished page instead of flashing a placeholder shell first.
export const instant = false;

export function generateStaticParams() {
  return getSlugs("blog").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost("blog", slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { type: "article", url: `/blog/${slug}`, title: post.title, description: post.description },
  };
}

const at = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await getPost("blog", slug);
  if (!post) notFound();
  const { Content } = post;
  const outline = getOutline("blog", slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          url: `${site.url}/blog/${slug}`,
          author: { "@type": "Person", "@id": `${site.url}/#person`, name: site.name, url: site.url },
        }}
      />
      {/* Same centred column and side column as the case studies. */}
      <div className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_75%_10%,var(--glow),transparent_70%)]"
        />
        <header className="relative mx-auto max-w-[64rem] px-5 pt-32 pb-4 sm:px-10 sm:pt-40">
          <Link
            href="/blog"
            className="load-rise group eyebrow inline-flex min-h-11 items-center gap-2 transition-colors duration-200 hover:text-foreground"
          >
            <span aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-x-0.5">
              ←
            </span>
            All posts
          </Link>
          <p className="load-rise eyebrow mt-8" style={at(1)}>
            Blog
          </p>
          <h1 className="load-name mt-5 max-w-[18ch] font-serif text-step-5 leading-[0.95] tracking-[-0.025em]">
            {post.title}
          </h1>
          <p className="load-rise mt-8 max-w-[46ch] text-step-1 leading-[1.45] tracking-[-0.017em] text-muted" style={at(2)}>
            {post.description}
          </p>
        </header>
      </div>

      <div className="mx-auto mt-14 grid max-w-[64rem] gap-12 px-5 sm:px-10 lg:mt-20 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14">
        <aside aria-label="About this post" className="lg:sticky lg:top-28 lg:self-start">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-border pt-5 text-sm lg:grid-cols-1">
            <div>
              <dt className="eyebrow mb-1.5">Published</dt>
              <dd>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </dd>
            </div>
            <div>
              <dt className="eyebrow mb-1.5">Reading time</dt>
              <dd className="tabular-nums">{outline.minutes} min</dd>
            </div>
          </dl>
          {outline.headings.length > 1 && (
            <nav aria-label="On this page" className="mt-8 hidden lg:block">
              <p className="eyebrow mb-3">On this page</p>
              <ol className="space-y-1 text-sm">
                {outline.headings.map((h) => (
                  <li key={h.id}>
                    <a
                      href={`#${h.id}`}
                      className="inline-flex min-h-8 items-center text-muted transition-colors duration-200 hover:text-foreground"
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
        </aside>

        <article className="prose">
          <Content />
        </article>
      </div>

      <ContactCta className="mx-auto mt-32 max-w-[64rem] px-5 sm:px-10" />

      <SiteFooter />
    </>
  );
}
