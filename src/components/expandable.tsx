"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * "Read more" that grows smoothly to its real height. The panel animates
 * grid-template-rows from 0fr to 1fr: the browser computes the target height
 * itself, so it is always exact (never clipped) and works in every modern browser.
 * Collapsed content is `inert`: hidden from keyboard and screen readers.
 */
export function Expandable({
  bar,
  children,
  className,
}: {
  /** Shown in the always-visible row, left of the toggle (e.g. stack tags). */
  bar?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className={className}>
      <div className="flex flex-col items-start gap-3 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        {bar}
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
          className="inline-flex min-h-11 shrink-0 items-center gap-1.5 font-medium text-brand-text transition-opacity duration-200 hover:opacity-80"
        >
          {open ? "Show less" : "Read more"}
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className={cn(
              "size-4 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
              open && "rotate-180",
            )}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </div>

      <div
        id={id}
        inert={!open}
        className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="min-h-0 overflow-hidden">
          <div
            className={cn(
              "pt-4 transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
              open ? "translate-y-0 opacity-100" : "-translate-y-1.5 opacity-0",
            )}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
