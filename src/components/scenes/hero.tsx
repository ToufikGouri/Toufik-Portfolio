import Link from "next/link";
import { site, presnip } from "@/lib/site";
import { isAvailable, availabilityLabel } from "@/lib/availability";

const at = (i: number) => ({ "--i": i }) as React.CSSProperties;

export function Hero() {
  return (
    <section aria-labelledby="hero-name" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      {/* Atmosphere: a static violet glow. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_50%_at_72%_26%,var(--glow),transparent_70%)]"
      />

      <div className="relative mx-auto flex w-full max-w-[90rem] flex-1 flex-col justify-end px-5 pt-28 pb-[var(--scene-pad)] sm:px-10">
        {isAvailable && (
          <p
            className="load-rise inline-flex items-center gap-2.5 self-start rounded-full border border-border py-1.5 pr-3.5 pl-3 text-sm"
            style={at(0)}
          >
            <span aria-hidden="true" className="pulse relative size-2 rounded-full bg-brand" />
            {availabilityLabel}
          </p>
        )}

        <h1
          id="hero-name"
          className="load-name mt-6 font-serif text-hero leading-[0.84] font-normal tracking-[-0.04em]"
        >
          <span className="block">Toufik</span>
          <span className="block pl-[0.3em] sm:pl-[0.42em]">Gouri</span>
        </h1>

        <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <p className="load-rise max-w-[36ch] text-step-1 leading-[1.4] tracking-[-0.017em] text-muted" style={at(1)}>
            {site.pitch.split(site.pitchAccent)[0]}
            <em className="font-serif text-[1.12em] whitespace-nowrap text-brand-text">{site.pitchAccent}</em>
            {site.pitch.split(site.pitchAccent)[1]}
          </p>
          <a
            href="#about"
            className="load-rise group inline-flex min-h-11 items-center gap-2 self-start text-sm text-muted transition-colors duration-200 hover:text-foreground sm:self-auto"
            style={at(2)}
          >
            Scroll
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-0.5">
              ↓
            </span>
          </a>
        </div>

        <dl
          className="load-rise mt-12 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-border pt-5 text-sm sm:grid-cols-3"
          style={at(3)}
        >
          <div>
            <dt className="eyebrow mb-1.5">Experience</dt>
            <dd>2+ years</dd>
          </div>
          <div>
            <dt className="eyebrow mb-1.5">Last shipped</dt>
            <dd>
              <Link
                href={`/work/${presnip.slug}`}
                className="underline decoration-border-strong underline-offset-4 transition-colors duration-200 hover:decoration-brand"
              >
                Presnip
              </Link>
              , a cross-browser extension
            </dd>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <dt className="eyebrow mb-1.5">Based in</dt>
            <dd>
              {site.city}, {site.country} · {site.timezoneLabel}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
