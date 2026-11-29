import { site } from "@/lib/site";
import { contactLine } from "@/lib/availability";
import { Reveal } from "@/components/reveal";
import { r } from "@/lib/reveal";
import { MagneticLink } from "@/components/magnetic-button";
import { CopyEmail } from "@/components/copy-email";
import { SiteFooter } from "@/components/site-footer";

export function Ending() {
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(site.emailSubject)}`;
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative flex min-h-[100svh] scroll-mt-0 flex-col overflow-hidden"
    >
      {/* min-h one full screen: at the bottom of the page the closing scene fills the
          view on its own, so nothing from the section above peeks in. No scroll margin:
          the Contact link lands with the scene filling the screen, flush to the very bottom. */}
      {/* The page closes on the same violet it opened with. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_55%_at_50%_100%,var(--glow),transparent_70%)]"
      />

      <Reveal className="relative mx-auto flex w-full max-w-[90rem] flex-1 flex-col px-5 py-[var(--scene-pad)] sm:px-10">
        <p className="eyebrow" {...r(0)}>
          Contact
        </p>
        <div className="mt-6 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <h2
            id="contact-title"
            className="font-serif text-display leading-[0.85] tracking-[-0.035em]"
            {...r(1)}
          >
            Let’s work
            <br />
            <em className="text-brand-text">together.</em>
          </h2>
          <div {...r(2)}>
            {/* Phones: a plain full-width button (the magnetic pull is mouse-only anyway). */}
            <a
              href={mailto}
              className="flex h-14 w-full items-center justify-center rounded-full bg-brand text-base font-medium text-brand-foreground shadow-[0_16px_40px_-14px_var(--glow)] transition-[filter,transform] duration-150 active:scale-[0.98] sm:hidden"
            >
              Email me
            </a>
            {/* Larger screens: the magnetic circle. */}
            <MagneticLink
              href={mailto}
              className="hidden size-48 place-items-center rounded-full bg-brand text-base font-medium text-brand-foreground shadow-[0_20px_60px_-10px_var(--glow)] transition-[filter] duration-200 hover:brightness-110 sm:grid"
            >
              Email me
            </MagneticLink>
          </div>
        </div>
        <div className="mt-12" {...r(3)}>
          <CopyEmail email={site.email} />
        </div>
        <p className="mt-4 max-w-[48ch] text-muted" {...r(4)}>
          {contactLine}
        </p>
      </Reveal>

      <SiteFooter className="relative" />
    </section>
  );
}
