import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Page not found",
};

const routes = [
  { href: "/", label: "Home", note: "Start from the top" },
  { href: "/#work", label: "Work", note: "Case studies and personal projects" },
  { href: "/#contact", label: "Contact", note: "Email is the best way to reach me" },
];

const at = (i: number) => ({ "--i": i }) as React.CSSProperties;

/** One full-screen scene, like the hero: a quiet giant "404", the message, and three ways back. */
export default function NotFound() {
  return (
    <div className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_50%_at_72%_26%,var(--glow),transparent_70%)]"
      />
      {/* The number is decoration; the heading below says it in words. */}
      <p
        aria-hidden="true"
        className="load-name pointer-events-none absolute -right-[0.04em] -bottom-[0.18em] font-serif text-[clamp(10rem,34vw,30rem)] leading-none tracking-[-0.05em] text-foreground/[0.045] select-none"
      >
        404
      </p>

      <div className="relative mx-auto flex w-full max-w-[64rem] flex-1 flex-col justify-center px-5 pt-24 pb-[var(--scene-pad)] sm:pt-32 sm:px-10">
        <p className="load-rise eyebrow">Error 404</p>
        <h1 className="load-name mt-5 max-w-[14ch] font-serif text-step-5 leading-[0.95] tracking-[-0.025em]">
          This page <em className="text-brand-text">doesn’t exist.</em>
        </h1>
        <p className="load-rise mt-8 max-w-[44ch] text-step-1 leading-[1.45] tracking-[-0.017em] text-muted" style={at(1)}>
          The link may be mistyped, or the page has moved. One of these will get you back on track.
        </p>

        <nav aria-label="Ways back" className="load-rise mt-12 max-w-[40rem]" style={at(2)}>
          <ul className="dim-list border-b border-border">
            {routes.map((route) => (
              <li key={route.href} className="dim-row border-t border-border transition-opacity duration-300">
                <Link
                  href={route.href}
                  className="group/row flex items-baseline justify-between gap-6 py-4 outline-offset-4"
                >
                  <span className="relative transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] before:absolute before:top-1/2 before:-left-4 before:size-1.5 before:-translate-y-1/2 before:scale-50 before:rounded-full before:bg-brand before:opacity-0 before:transition-[opacity,scale] before:duration-300 group-hover/row:before:scale-100 group-hover/row:before:opacity-100 group-focus-visible/row:before:scale-100 group-focus-visible/row:before:opacity-100 motion-safe:group-hover/row:translate-x-4 motion-safe:group-focus-visible/row:translate-x-4">
                    {route.label}
                  </span>
                  <span className="flex items-baseline gap-3 text-sm text-muted transition-colors duration-300 group-hover/row:text-foreground">
                    <span className="hidden sm:inline">{route.note}</span>
                    <span
                      aria-hidden="true"
                      className="transition-[transform,color] duration-300 group-hover/row:translate-x-1 group-hover/row:text-brand-text"
                    >
                      →
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <SiteFooter className="relative" />
    </div>
  );
}
