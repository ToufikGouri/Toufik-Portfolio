import { Reveal } from "@/components/reveal";
import { r } from "@/lib/reveal";

// Site system: mono eyebrow label, statement in sans with one violet serif-italic accent, muted body.
export function Statement() {
  return (
    <section id="about" aria-labelledby="about-label" className="scene">
      <Reveal className="mx-auto grid max-w-[90rem] gap-8 px-5 sm:px-10 lg:grid-cols-[14rem_1fr]">
        <h2 id="about-label" className="eyebrow pt-3" {...r(0)}>
          About
        </h2>
        <div>
          <p className="max-w-[24ch] text-step-4 leading-[1.08] tracking-[-0.03em]" {...r(1)}>
            I build products end to end, from the first component to production.
          </p>
          <p className="mt-2 text-step-4 leading-[1.08] tracking-[-0.03em]" {...r(2)}>
            Calm, fast, and <em className="font-serif text-[1.08em] text-brand-text">built to last.</em>
          </p>
          {/* Facts checked against the resume: started as an intern (CodTech, Quilr AI); shared libraries
              at Quilr AI and Defenxee; owned a frontend solo + team standards at Defenxee. No hardcoded
              years here (they go stale); company/domain specifics live in Experience and Work. */}
          <p className="mt-12 max-w-[56ch] text-step-1 leading-[1.5] tracking-[-0.017em] text-muted" {...r(3)}>
            Across my roles, I’ve covered the whole frontend: product UI, shared component libraries, and the standards
            that keep a codebase healthy, growing from intern to owning a frontend on my own. I care about speed,
            clarity, and the details people only notice when they’re missing.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
