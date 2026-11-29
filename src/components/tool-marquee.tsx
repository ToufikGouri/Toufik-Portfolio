"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * The full toolkit drifting slowly across the page.
 * - Pauses on hover, and with the button (keyboard and touch users too).
 * - Stays still for people who prefer reduced motion (the button is then hidden).
 * - Screen readers get the same tools as a plain list instead of the moving copy.
 */
export function ToolMarquee({ tools }: { tools: readonly string[] }) {
  const [paused, setPaused] = useState(false);
  const row = [...tools, ...tools]; // doubled so the loop is seamless

  return (
    <div className="relative">
      <ul className="sr-only" aria-label="Full toolkit">
        {tools.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <div aria-hidden="true" className={cn("marquee-wrap select-none", paused && "is-paused")}>
        <div className="marquee flex w-max items-center gap-10 font-serif text-step-4 whitespace-nowrap text-faint">
          {row.map((t, i) => (
            <span key={i} className="flex items-center gap-10">
              {t}
              <span className="size-2 rounded-full bg-brand/70" />
            </span>
          ))}
        </div>
      </div>

      <div className="mt-8 flex justify-center motion-reduce:hidden">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? "Play the moving tool list" : "Pause the moving tool list"}
          className="grid size-11 place-items-center rounded-full border border-border text-muted transition-[color,border-color,transform] duration-200 hover:border-brand/50 hover:text-foreground active:scale-[0.95]"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="currentColor">
            {paused ? <path d="M8 5.5v13l11-6.5-11-6.5Z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}
          </svg>
        </button>
      </div>
    </div>
  );
}
