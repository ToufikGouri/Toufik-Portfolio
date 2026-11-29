import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getPost, getSlugs } from "@/lib/posts";
import { site, work, presnip } from "@/lib/site";
import { WorkArt } from "@/components/work-art";
import { JsonLd } from "@/components/json-ld";
import { ContactCta } from "@/components/contact-cta";
import { SiteFooter } from "@/components/site-footer";

// Every case study is prerendered from generateStaticParams, so navigating here
// waits for the finished page instead of flashing a placeholder shell first.
export const instant = false;

// Case-study order: company work first, then Presnip; "Next project" cycles through it.
const order = [...work.map((w) => w.slug), presnip.slug];

function facts(slug: string) {
  const w = work.find((x) => x.slug === slug);
  if (w) return { title: w.title, company: w.company, year: w.year, role: w.role, stack: w.stack, outcome: w.outcome };
  return {
    title: presnip.title,
    company: "Personal project",
    year: presnip.year,
    role: presnip.role,
    stack: presnip.stack,
    outcome: presnip.outcome,
  };
}

export function generateStaticParams() {
  return getSlugs("work").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost("work", slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { type: "article", url: `/work/${slug}`, title: post.title, description: post.description },
  };
}

const at = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const post = await getPost("work", slug);
  if (!post) notFound();
  const { Content } = post;
  const f = facts(slug);
  const art = work.find((w) => w.slug === slug)?.art;
  const nextSlug = order[(order.indexOf(slug) + 1) % order.length];
  const next = facts(nextSlug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          url: `${site.url}/work/${slug}`,
          author: { "@type": "Person", "@id": `${site.url}/#person`, name: site.name, url: site.url },
        }}
      />

      {/* One centred column for the whole page, so the title, visual and story share an edge. */}
      <div className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_75%_10%,var(--glow),transparent_70%)]"
        />

        {/* Title */}
        <header className="relative mx-auto max-w-[64rem] px-5 pt-32 pb-14 sm:px-10 sm:pt-40">
          <Link
            href="/#work"
            className="load-rise group eyebrow inline-flex min-h-11 items-center gap-2 transition-colors duration-200 hover:text-foreground"
          >
            <span aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-x-0.5">
              ←
            </span>
            All work
          </Link>
          <p className="load-rise eyebrow mt-8" style={at(1)}>
            Case study · {f.company}
            {post.nda && " · Under NDA"}
          </p>
          <h1 className="load-name mt-5 font-serif text-step-5 leading-[0.95] tracking-[-0.025em]">{f.title}</h1>
          <p className="load-rise mt-8 max-w-[46ch] text-step-1 leading-[1.45] tracking-[-0.017em] text-muted" style={at(2)}>
            {post.description}
          </p>
        </header>

        {/* Visual */}
        <div className="load-rise relative mx-auto max-w-[64rem] px-5 sm:px-10" style={at(3)}>
          {art ? (
            <WorkArt kind={art} uid="hero" className="w-full rounded-3xl" />
          ) : (
            <div className="overflow-hidden rounded-3xl border border-border">
              <Image
                src="/work/presnip.webp"
                alt="Presnip's snippet list open in an email reply, after typing @ps:"
                width={1200}
                height={629}
                priority
                sizes="(min-width: 1024px) 944px, 100vw"
                className="w-full"
              />
            </div>
          )}
        </div>
      </div>

      {/* Details beside the story: sticky on wide screens (like Experience), a strip on phones. */}
      <div className="mx-auto mt-14 grid max-w-[64rem] gap-12 px-5 sm:px-10 lg:mt-20 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14">
        <aside aria-label="Project details" className="lg:sticky lg:top-28 lg:self-start">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-border pt-5 text-sm lg:grid-cols-1">
            <div>
              <dt className="eyebrow mb-1.5">Year</dt>
              <dd className="tabular-nums">{f.year}</dd>
            </div>
            <div>
              <dt className="eyebrow mb-1.5">Role</dt>
              <dd>{f.role}</dd>
            </div>
            <div className="col-span-2 lg:col-span-1">
              <dt className="eyebrow mb-1.5">Outcome</dt>
              <dd className="text-muted">{f.outcome}</dd>
            </div>
            <div className="col-span-2 lg:col-span-1">
              <dt className="eyebrow mb-2">Stack</dt>
              <dd>
                <ul className="flex flex-wrap gap-1.5" aria-label="Stack">
                  {f.stack.map((t) => (
                    <li
                      key={t}
                      translate="no"
                      className="rounded-full border border-border px-2 py-0.5 font-mono text-[0.6875rem] leading-5 text-muted"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </aside>

        <article className="prose">
          <Content />
        </article>
      </div>

      {/* Next project */}
      <section aria-label="Next project" className="mx-auto mt-32 max-w-[64rem] px-5 sm:px-10">
        <Link href={`/work/${nextSlug}`} className="group block border-t border-border pt-10">
          <span className="eyebrow">Next project</span>
          <span className="mt-4 flex items-end justify-between gap-6">
            <span className="font-serif text-step-5 leading-[0.95] tracking-[-0.025em] transition-colors duration-300 group-hover:text-brand-text">
              {next.title}
            </span>
            <span
              aria-hidden="true"
              className="mb-3 text-step-3 text-muted transition-[transform,color] duration-300 group-hover:translate-x-2 group-hover:text-brand-text"
            >
              →
            </span>
          </span>
        </Link>
      </section>

      <ContactCta className="mx-auto mt-32 max-w-[64rem] px-5 sm:px-10" />

      <SiteFooter />
    </>
  );
}
