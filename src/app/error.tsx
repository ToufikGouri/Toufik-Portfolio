"use client"; // Error boundaries must be Client Components.

import { useEffect } from "react";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";

/**
 * Shown if any page throws while it runs (for example, a browser extension
 * breaking a script). Same scene as the 404, with a way to try again.
 * The header comes from the root layout, so navigation still works.
 */
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    // Leaves a trace in the browser console; Vercel shows server-side errors in its logs.
    console.error(error);
  }, [error]);

  return (
    <div className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <title>Something went wrong · Toufik Gouri</title>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_50%_at_72%_26%,var(--glow),transparent_70%)]"
      />

      <div className="relative mx-auto flex w-full max-w-[64rem] flex-1 flex-col justify-center px-5 pt-24 pb-[var(--scene-pad)] sm:px-10 sm:pt-32">
        <p className="eyebrow">Error</p>
        <h1 className="mt-5 max-w-[14ch] font-serif text-step-5 leading-[0.95] tracking-[-0.025em]">
          Something <em className="text-brand-text">went wrong.</em>
        </h1>
        <p className="mt-8 max-w-[44ch] text-step-1 leading-[1.45] tracking-[-0.017em] text-muted">
          This part of the page didn’t load. Trying again usually fixes it.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => retry()}
            className="inline-flex h-12 items-center rounded-full bg-brand px-6 text-base font-medium text-brand-foreground shadow-[0_16px_40px_-14px_var(--glow)] transition-[filter,transform] duration-150 hover:brightness-110 active:scale-[0.97]"
          >
            Try again
          </button>
          <Link
            href="/"
            className="group inline-flex h-12 items-center gap-1.5 rounded-full border border-border px-6 text-base font-medium transition-[border-color,transform] duration-200 hover:border-brand/50 active:scale-[0.97]"
          >
            Back home
            <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
              →
            </span>
          </Link>
        </div>
      </div>

      <SiteFooter className="relative" />
    </div>
  );
}
