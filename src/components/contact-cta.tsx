import { site } from "@/lib/site";
import { contactLine } from "@/lib/availability";
import { r } from "@/lib/reveal";
import { Reveal } from "@/components/reveal";
import { CopyEmail } from "@/components/copy-email";

/**
 * A compact "Let's work together" for the end of inner pages: the same words,
 * email button and copy pill as the home page's Contact scene, at section size.
 */
export function ContactCta({ className }: { className?: string }) {
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(site.emailSubject)}`;
  return (
    <Reveal as="section" aria-labelledby="cta-title" className={className}>
      <p className="eyebrow" {...r(0)}>
        Contact
      </p>
      <h2 id="cta-title" className="mt-4 font-serif text-step-5 leading-[0.95] tracking-[-0.02em]" {...r(1)}>
        Let’s work <em className="text-brand-text">together.</em>
      </h2>
      <p className="mt-5 max-w-[48ch] text-muted" {...r(2)}>
        {contactLine}
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3" {...r(3)}>
        <a
          href={mailto}
          className="inline-flex h-12 items-center rounded-full bg-brand px-6 text-base font-medium text-brand-foreground shadow-[0_16px_40px_-14px_var(--glow)] transition-[filter,transform] duration-150 hover:brightness-110 active:scale-[0.97]"
        >
          Email me
        </a>
        <CopyEmail email={site.email} />
      </div>
    </Reveal>
  );
}
