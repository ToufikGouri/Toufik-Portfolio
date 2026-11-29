"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import type { PersonalProject } from "@/lib/site";
import { LazyVideo } from "@/components/lazy-video";
import { cn } from "@/lib/utils";

/**
 * A 3D coverflow carousel: the active project faces you, neighbours turn away
 * on either side. Arrows, dots, swipe, ←/→ keys, or clicking a side card all
 * move it. Only transform and opacity animate (GPU-friendly); reduced-motion
 * users get instant changes. Works with any number of projects.
 */
export function ProjectCarousel({ projects }: { projects: PersonalProject[] }) {
  const [active, setActive] = useState(0);
  const n = projects.length;
  const drag = useRef<{ x: number; id: number } | null>(null);

  const go = (i: number) => setActive(((i % n) + n) % n);
  const next = () => go(active + 1);
  const prev = () => go(active - 1);

  // Shortest signed distance from the active card, so the ring wraps around.
  const offsetOf = (i: number) => {
    let d = i - active;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d;
  };

  const current = projects[active];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Personal projects"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          next();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          prev();
        }
      }}
    >
      {/* Stage */}
      <div
        className="relative mx-auto aspect-[1572/824] w-[min(46rem,82vw)] touch-pan-y select-none [perspective:1600px]"
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, id: e.pointerId };
        }}
        onPointerUp={(e) => {
          if (!drag.current || drag.current.id !== e.pointerId) return;
          const dx = e.clientX - drag.current.x;
          drag.current = null;
          if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
        }}
        onPointerCancel={() => (drag.current = null)}
      >
        <div className="absolute inset-0 [transform-style:preserve-3d]">
          {projects.map((p, i) => {
            const d = offsetOf(i);
            const abs = Math.abs(d);
            const isActive = d === 0;
            const visible = abs <= 2;
            return (
              <div
                key={p.title}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${n}: ${p.title}`}
                aria-hidden={!isActive}
                onClick={() => !isActive && go(i)}
                className={cn(
                  "absolute inset-0 transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] will-change-transform motion-reduce:transition-none",
                  !isActive && "cursor-pointer",
                )}
                style={{
                  transform: `translateX(${d * 62}%) translateZ(${-abs * 220}px) rotateY(${-d * 32}deg)`,
                  opacity: visible ? (isActive ? 1 : abs === 1 ? 0.85 : 0.35) : 0,
                  filter: isActive ? "none" : "brightness(0.75)",
                  zIndex: 10 - abs,
                  pointerEvents: visible ? "auto" : "none",
                }}
              >
                <div
                  className={cn(
                    "h-full w-full overflow-hidden rounded-2xl border bg-surface transition-shadow duration-700",
                    isActive
                      ? "border-border-strong/40 shadow-[0_40px_100px_-30px_rgba(127,34,254,0.5)]"
                      : "border-border",
                  )}
                >
                  {isActive && p.video ? (
                    <LazyVideo
                      sources={p.video}
                      poster={p.image.src}
                      label={p.image.alt}
                      className="block h-full w-full object-cover"
                    />
                  ) : (
                    <Image
                      src={p.image.src}
                      alt={p.image.alt}
                      width={1200}
                      height={629}
                      sizes="(min-width: 768px) 736px, 82vw"
                      // Lazy: the carousel is far down the page. Browsers start lazy images
                      // well before they scroll into view, so they're ready in time.
                      loading="lazy"
                      className="h-full w-full object-cover"
                      draggable={false}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Controls */}
      {n > 1 && (
        <div className="mt-10 flex items-center justify-center gap-5">
          <ArrowButton direction="prev" onClick={prev} />
          <div className="flex items-center gap-2">
            {projects.map((p, i) => (
              <button
                key={p.title}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show ${p.title}`}
                aria-current={i === active}
                className="grid size-6 place-items-center"
              >
                <span
                  className={cn(
                    "block h-1.5 rounded-full transition-[width,background-color] duration-500",
                    i === active ? "w-6 bg-brand" : "w-1.5 bg-border-strong",
                  )}
                />
              </button>
            ))}
          </div>
          <ArrowButton direction="next" onClick={next} />
        </div>
      )}

      {/* Details for the active project, announced when it changes */}
      <div aria-live="polite" className="mx-auto mt-12 grid max-w-5xl gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div key={`${current.title}-a`} className="animate-[fade_400ms_ease-out]">
          <p className="font-mono text-sm text-muted tabular-nums">
            {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")} · {current.year}
          </p>
          <h3 className="mt-3 font-serif text-step-5 leading-[0.95] tracking-[-0.02em]">{current.title}</h3>
          <p className="mt-4 text-step-1 leading-[1.4] tracking-[-0.017em]">{current.tagline}</p>
        </div>
        <div key={`${current.title}-b`} className="animate-[fade_400ms_ease-out] lg:pt-9">
          <p className="leading-relaxed text-muted">{current.summary}</p>
          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Stack">
            {current.stack.map((t) => (
              <li
                key={t}
                translate="no"
                className="rounded-full border border-border px-2 py-0.5 font-mono text-[0.6875rem] leading-5 text-muted"
              >
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap items-center gap-3 empty:hidden">
            {current.links.map((l) =>
              l.internal ? (
                <Link
                  key={l.href}
                  href={l.href}
                  className="group inline-flex h-11 items-center gap-1.5 rounded-full border border-border px-5 text-sm font-medium transition-colors duration-200 hover:border-brand/50"
                >
                  {l.label}
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
                    →
                  </span>
                </Link>
              ) : (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition-[filter,transform,border-color] duration-150 active:scale-[0.97]",
                    l.primary
                      ? "bg-brand text-brand-foreground hover:brightness-110"
                      : "border border-border hover:border-brand/50",
                  )}
                >
                  {l.label}
                  <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ArrowButton({ direction, onClick }: { direction: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous project" : "Next project"}
      className="grid size-11 place-items-center rounded-full border border-border text-muted transition-[color,border-color,transform] duration-200 hover:border-brand/50 hover:text-foreground active:scale-[0.95]"
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={cn("size-4", direction === "prev" && "rotate-180")}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </button>
  );
}
