import type { Metadata } from "next";
import Link from "next/link";
import { ContactCta } from "@/components/contact-cta";
import { Reveal } from "@/components/reveal";
import { r } from "@/lib/reveal";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Uses",
  description: "The languages, frameworks, tools and AI setup I use to build frontends.",
  alternates: { canonical: "/uses" },
  openGraph: { type: "website", url: "/uses", title: "Uses", description: "The languages, frameworks, tools and AI setup I use to build frontends." },
};

// Everything here is on the resume or in the projects on this site. Keep it that way.
const groups: { title: string; items: { name: string; note?: string }[] }[] = [
  {
    title: "Languages",
    items: [{ name: "TypeScript" }, { name: "JavaScript" }, { name: "HTML" }, { name: "CSS" }],
  },
  {
    title: "Frameworks",
    items: [
      { name: "React 19" },
      { name: "Next.js", note: "App Router" },
      { name: "Vite" },
      { name: "Tailwind CSS v4" },
      { name: "shadcn/ui", note: "the base for component libraries" },
      { name: "Zustand, Jotai and Redux", note: "state" },
      { name: "WXT", note: "browser extensions on Manifest V3" },
    ],
  },
  {
    title: "Quality",
    items: [
      { name: "Storybook", note: "documentation and visual testing" },
      { name: "Vitest", note: "unit tests" },
      { name: "ESLint, Prettier and Husky", note: "standards on every commit" },
      { name: "Verdaccio", note: "private package registry" },
    ],
  },
  {
    title: "Workflow",
    items: [
      { name: "GitHub and GitLab" },
      { name: "Figma", note: "design handoff" },
      { name: "Jira", note: "planning" },
    ],
  },
  {
    title: "Editors",
    items: [{ name: "Cursor" }, { name: "VS Code" }],
  },
  {
    title: "AI",
    items: [
      { name: "Claude Code", note: "agentic work inside the repo" },
      { name: "Claude and ChatGPT", note: "thinking through problems and debugging" },
      { name: "The right model for the task", note: "lighter for routine work, stronger for hard problems" },
      { name: "Project context files", note: "so tools follow each codebase’s conventions" },
    ],
  },
  {
    title: "Hosting",
    items: [{ name: "Vercel" }, { name: "Netlify" }],
  },
];

const at = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function UsesPage() {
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
            Uses
          </p>
          <h1 className="load-name mt-5 font-serif text-step-5 leading-[0.95] tracking-[-0.025em]">
            What I <em className="text-brand-text">build with.</em>
          </h1>
          <p className="load-rise mt-8 max-w-[46ch] text-step-1 leading-[1.45] tracking-[-0.017em] text-muted" style={at(2)}>
            The languages, frameworks and tools I reach for when building frontends.
          </p>
        </header>
      </div>

      {/* Each group: its label on the left (like the case-study side column), rows on the right. */}
      <div className="mx-auto mt-14 flex max-w-[64rem] flex-col gap-12 px-5 sm:px-10 lg:mt-20 lg:gap-16">
        {groups.map((group) => {
          const id = `uses-${group.title.toLowerCase()}`;
          return (
            <Reveal
              key={group.title}
              as="section"
              threshold={0.1}
              aria-labelledby={id}
              className="grid gap-4 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14"
            >
              <h2
                id={id}
                className="eyebrow flex items-baseline justify-between border-t border-border pt-5 lg:sticky lg:top-28 lg:self-start"
                {...r(0)}
              >
                {group.title}
                <span className="text-muted tabular-nums" aria-hidden="true">
                  {String(group.items.length).padStart(2, "0")}
                </span>
              </h2>
              <ul className="dim-list border-b border-border">
                {group.items.map((item, i) => (
                  <li key={item.name} className="dim-row group/row border-t border-border transition-opacity duration-300">
                    <div
                      className="flex flex-col gap-0.5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                      {...r(i + 1)}
                    >
                      {/* On hover the name eases forward and a violet dot fills the space it left. */}
                      <span
                        translate="no"
                        className="relative self-start transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] before:absolute before:top-1/2 before:-left-4 before:size-1.5 before:-translate-y-1/2 before:scale-50 before:rounded-full before:bg-brand before:opacity-0 before:transition-[opacity,scale] before:duration-300 group-hover/row:before:scale-100 group-hover/row:before:opacity-100 motion-safe:group-hover/row:translate-x-4"
                      >
                        {item.name}
                      </span>
                      {item.note && (
                        <span className="text-sm text-muted transition-colors duration-300 group-hover/row:text-foreground sm:text-right">
                          {item.note}
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}

        <p className="text-muted lg:ml-[calc(13rem+3.5rem)]">
          How I use AI day to day is in{" "}
          <Link
            href="/blog/how-i-work-with-ai"
            className="text-foreground underline decoration-border-strong underline-offset-4 transition-colors duration-200 hover:decoration-brand"
          >
            How I work with AI
          </Link>
          .
        </p>
      </div>

      <ContactCta className="mx-auto mt-32 max-w-[64rem] px-5 sm:px-10" />

      <SiteFooter />
    </>
  );
}
