"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * The email address as a real button: one click copies it.
 * - Pill like the site's other secondary buttons; the icon swaps copy → check.
 * - Confirms with "Copied" (violet) for 2s, announced to screen readers.
 * - If the clipboard is blocked, it falls back to opening the mail app.
 */
export function CopyEmail({ email, className }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy email address ${email}`}
      className={cn(
        "group inline-flex h-12 max-w-full items-center gap-3 rounded-full border pr-2 pl-5 text-base transition-[border-color,background-color,transform] duration-200 active:scale-[0.98]",
        copied
          ? "border-brand/60 bg-brand-soft/40"
          : "border-border hover:border-brand/50 hover:bg-surface/60",
        className,
      )}
    >
      <span className="truncate">{email}</span>

      <span
        className={cn(
          "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3 text-sm font-medium transition-colors duration-200",
          copied ? "bg-brand text-brand-foreground" : "bg-surface-2 text-muted group-hover:text-foreground",
        )}
      >
        <span aria-hidden="true" className="relative grid size-4 place-items-center">
          <svg
            viewBox="0 0 24 24"
            className={cn(
              "col-start-1 row-start-1 size-4 transition-[opacity,scale] duration-200",
              copied ? "scale-50 opacity-0" : "scale-100 opacity-100",
            )}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="8" y="8" width="12" height="12" rx="2.5" />
            <path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8" />
          </svg>
          <svg
            viewBox="0 0 24 24"
            className={cn(
              "col-start-1 row-start-1 size-4 transition-[opacity,scale] duration-200",
              copied ? "scale-100 opacity-100" : "scale-50 opacity-0",
            )}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12.5 10 17 19 7" />
          </svg>
        </span>
        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      </span>
    </button>
  );
}
