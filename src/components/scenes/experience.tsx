import Link from "next/link";
import { experience, duration, formatMonth } from "@/lib/site";
import { Reveal } from "@/components/reveal";
import { Expandable } from "@/components/expandable";
import { r } from "@/lib/reveal";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="exp-title" className="scene">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-5 sm:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-20">
        <Reveal className="lg:sticky lg:top-24 lg:self-start">
          <p className="eyebrow" {...r(0)}>
            Experience
          </p>
          <h2 id="exp-title" className="mt-4 font-serif text-step-5 leading-[0.95] tracking-[-0.02em]" {...r(1)}>
            Where I’ve <em className="text-brand-text">worked</em>
          </h2>
          <p className="mt-6 max-w-[36ch] leading-relaxed text-muted" {...r(2)}>
            From a MERN internship to owning a product’s frontend on my own.
          </p>
        </Reveal>

        {/* The line fills as you scroll and each dot lights up when it reaches it. */}
        <ol className="relative" style={{ viewTimelineName: "--timeline" } as React.CSSProperties}>
          <div aria-hidden="true" className="absolute top-2 bottom-2 left-[11px] w-px bg-border">
            <div className="timeline-fill h-full w-full bg-brand" />
          </div>

          {experience.map((job) => {
            const first = job.roles[job.roles.length - 1];
            const last = job.roles[0];
            const grouped = job.roles.length > 1;
            return (
              <li key={job.company} className="relative pb-14 pl-12 last:pb-0">
                <span
                  aria-hidden="true"
                  className="timeline-dot absolute top-1.5 left-0 size-[23px] rounded-full border-[6px] border-background bg-brand shadow-[0_0_0_1px_var(--brand),0_0_24px_var(--glow)]"
                />
                <Reveal threshold={0.15}>
                  {/* The reveal animation lives on this wrapper so its transition can't
                      override the card's own hover transition (which made the hover snap). */}
                  <div {...r(0)}>
                  <article className="rounded-2xl border border-border bg-surface/60 p-6 transition-[box-shadow,border-color] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-brand/20 hover:shadow-[0_10px_28px_-18px_rgba(127,34,254,0.35)] sm:p-7">
                    <header className="flex items-start gap-4">
                      <span
                        aria-hidden="true"
                        className="grid size-11 shrink-0 place-items-center rounded-xl bg-surface-2 font-serif text-xl"
                      >
                        {job.mark}
                      </span>
                      <div className="min-w-0">
                        {grouped ? (
                          <>
                            <h3 className="text-step-1 font-medium tracking-[-0.017em]">{job.company}</h3>
                            <p className="text-sm text-muted">{duration(first.start, last.end)}</p>
                          </>
                        ) : (
                          <>
                            <h3 className="text-step-1 font-medium tracking-[-0.017em]">{last.title}</h3>
                            <p className="text-sm text-muted">
                              {job.company} · {formatMonth(last.start)} – {formatMonth(last.end)} ·{" "}
                              {duration(last.start, last.end)}
                            </p>
                          </>
                        )}
                      </div>
                    </header>

                    {grouped && (
                      <ol className="mt-5 ml-[1.35rem] border-l border-border pl-6">
                        {job.roles.map((role) => (
                          <li key={role.title} className="relative pb-4 last:pb-0">
                            <span
                              aria-hidden="true"
                              className="absolute top-2 -left-[1.72rem] size-2 rounded-full bg-border-strong"
                            />
                            <p className="font-medium">{role.title}</p>
                            <p className="text-sm text-muted">
                              {formatMonth(role.start)}
                              {role.start !== role.end && ` – ${formatMonth(role.end)}`} · {duration(role.start, role.end)}
                              {role.note && <span className="text-foreground"> · {role.note}</span>}
                            </p>
                          </li>
                        ))}
                      </ol>
                    )}

                    <p className="mt-5 leading-relaxed text-muted">{job.summary}</p>

                    {job.badges.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Highlights">
                        {job.badges.map((b) => (
                          <li
                            key={b}
                            className="rounded-lg bg-brand-soft px-2.5 py-1 text-[0.8125rem] font-medium text-brand-soft-foreground"
                          >
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}

                    <Expandable
                      className="mt-5 border-t border-border pt-4"
                      bar={
                        <ul className="flex flex-wrap gap-1.5" aria-label="Stack">
                          {job.stack.map((t) => (
                            <li
                              key={t}
                              translate="no"
                              className="rounded-full border border-border px-2 py-0.5 font-mono text-[0.6875rem] leading-5 text-muted"
                            >
                              {t}
                            </li>
                          ))}
                        </ul>
                      }
                    >
                      <ul className="flex flex-col gap-2.5 text-[0.9375rem] leading-relaxed">
                        {job.details.map((d) => (
                          <li key={d} className="relative pl-5 text-muted before:absolute before:top-[0.7em] before:left-0 before:size-1.5 before:rounded-full before:bg-brand">
                            {d}
                          </li>
                        ))}
                      </ul>
                      {job.caseStudy && (
                        <Link
                          href={`/work/${job.caseStudy}`}
                          className="group/link mt-5 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium transition-colors hover:text-brand-text"
                        >
                          Read the case study
                          <span aria-hidden="true" className="transition-transform group-hover/link:translate-x-0.5">
                            →
                          </span>
                        </Link>
                      )}
                    </Expandable>
                  </article>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
