import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { r } from "@/lib/reveal";

const steps = [
  {
    title: "Plan",
    body: "Architecture and component APIs, sketched before any code.",
    icon: (
      <path d="M4 20h4L19 9l-4-4L4 16v4Zm9-13 4 4M4 20l2.5-2.5" />
    ),
  },
  {
    title: "Context",
    body: "Context files so every tool follows the codebase’s conventions.",
    icon: (
      <>
        <rect x="5" y="3.5" width="14" height="17" rx="2" />
        <path d="M8.5 8h7M8.5 12h7M8.5 16h4" />
      </>
    ),
  },
  {
    title: "Build",
    body: "Scoped edits with the right model for the task, not rewrites.",
    icon: (
      <>
        <path d="m8 8-4 4 4 4M16 8l4 4-4 4" />
        <path d="m13.5 5-3 14" />
      </>
    ),
  },
  {
    title: "Review",
    body: "I stay in charge of the decisions. AI is the multiplier, not the driver.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="m8.5 12.2 2.4 2.4 4.8-5" />
      </>
    ),
    highlight: true,
  },
];

export function AiWorkflow() {
  return (
    <section aria-labelledby="ai-title" className="scene">
      <Reveal className="mx-auto max-w-[90rem] px-5 sm:px-10">
        <p className="eyebrow" {...r(0)}>
          How I work with AI
        </p>
        <h2 id="ai-title" className="mt-4 max-w-[18ch] font-serif text-step-5 leading-[0.95] tracking-[-0.02em]" {...r(1)}>
          AI speeds me up. It doesn’t <em className="text-brand-text">decide for me.</em>
        </h2>

        {/* Phones: compact rows (icon left, text right) joined by a vertical line.
            Wide screens: four left-aligned columns joined by a horizontal line.
            Like the Experience timeline, a violet line fills along a dashed track as you
            scroll and each icon lights up when it arrives (CSS scroll-driven, globals.css). */}
        <ol className="flow-list mt-16 grid gap-10 lg:mt-20 lg:grid-cols-4 lg:gap-6">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="flow-step relative grid grid-cols-[3.5rem_1fr] items-start gap-x-5 lg:grid-cols-1"
              {...r(2 + i)}
            >
              <span
                className={`flow-icon relative z-10 grid size-14 place-items-center rounded-2xl border bg-background ${
                  s.highlight ? "flow-icon-active" : ""
                }`}
              >
                {s.highlight && (
                  <span aria-hidden="true" className="flow-ring-wrap pointer-events-none absolute inset-0">
                    <span className="flow-ring absolute -inset-px rounded-2xl border border-brand" />
                  </span>
                )}
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="size-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {s.icon}
                </svg>
              </span>
              <div className="pt-1 lg:pt-5">
                <p className="font-mono text-[0.75rem] text-muted tabular-nums">0{i + 1}</p>
                <h3 className="mt-1 text-step-1 font-medium tracking-[-0.017em]">{s.title}</h3>
                <p className="mt-2 max-w-[30ch] text-[0.9375rem] leading-relaxed text-muted">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-14" {...r(6)}>
          <Link
            href="/blog/how-i-work-with-ai"
            className="group inline-flex min-h-11 items-center gap-1.5 text-sm font-medium transition-colors hover:text-brand-text"
          >
            Read the full workflow
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
