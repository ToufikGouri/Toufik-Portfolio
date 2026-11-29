import { capabilities, marqueeTools } from "@/lib/site";
import { Reveal } from "@/components/reveal";
import { r } from "@/lib/reveal";
import { ToolMarquee } from "@/components/tool-marquee";

export function Capabilities() {
  return (
    <section aria-labelledby="cap-title" className="scene overflow-hidden">
      <Reveal className="relative mx-auto max-w-[90rem] px-5 sm:px-10">
        <p className="eyebrow" {...r(0)}>
          What I do
        </p>
        <h2 id="cap-title" className="mt-4 font-serif text-step-5 leading-[0.95] tracking-[-0.02em]" {...r(1)}>
          Three things I do <em className="text-brand-text">well</em>
        </h2>

        <ol className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
          {capabilities.map((c, i) => (
            <li key={c.title} className="flex flex-col bg-background p-7 sm:p-9" {...r(2 + i)}>
              <span className="font-mono text-sm text-muted tabular-nums">0{i + 1}</span>
              <h3 className="mt-10 text-step-2 leading-[1.15] font-medium tracking-[-0.02em]">{c.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{c.body}</p>
              <p className="mt-auto pt-8 font-mono text-[0.75rem] leading-6 text-muted" translate="no">
                {/* Each separator sticks to the tool before it, so a wrapped line never starts with "·" */}
                {c.tools.map((t, j) => (
                  <span key={t} className="whitespace-nowrap">
                    {t}
                    {j < c.tools.length - 1 && " · "}
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ol>
      </Reveal>

      {/* The full toolkit, drifting slowly; pausable. */}
      <div className="mt-20">
        <ToolMarquee tools={marqueeTools} />
      </div>
    </section>
  );
}
