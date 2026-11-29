import { work, personalProjects } from "@/lib/site";
import { Reveal } from "@/components/reveal";
import { r } from "@/lib/reveal";
import { WorkIndex } from "@/components/scenes/work-index";
import { ProjectCarousel } from "@/components/project-carousel";

export function SelectedWork() {
  return (
    <>
      <section id="work" aria-labelledby="work-title" className="scene">
        <div className="mx-auto max-w-[90rem] px-5 sm:px-10">
          <Reveal className="mb-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow" {...r(0)}>
                Selected work · at companies
              </p>
              <h2 id="work-title" className="mt-4 font-serif text-step-5 leading-[0.95] tracking-[-0.02em]" {...r(1)}>
                Work I’m <em className="text-brand-text">proud of</em>
              </h2>
            </div>
            <p className="max-w-[34ch] text-sm leading-relaxed text-muted" {...r(2)}>
              Client work is under NDA, so the case studies focus on decisions and outcomes, not screenshots.
            </p>
          </Reveal>
          <WorkIndex items={work} />
        </div>
      </section>

      <section aria-labelledby="own-title" className="scene overflow-hidden">
        <div className="mx-auto max-w-[90rem] px-5 sm:px-10">
          <Reveal className="mb-14">
            <p className="eyebrow" {...r(0)}>
              Personal projects
            </p>
            <h2 id="own-title" className="mt-4 font-serif text-step-5 leading-[0.95] tracking-[-0.02em]" {...r(1)}>
              Things I’ve built <em className="text-brand-text">on my own</em>
            </h2>
          </Reveal>
          <ProjectCarousel projects={personalProjects} />
        </div>
      </section>
    </>
  );
}
