"use client";

import { useEffect, useRef } from "react";

/**
 * A muted loop that only loads once it is near the viewport, plays while visible,
 * and stays on its poster for people who prefer reduced motion.
 */
export function LazyVideo({
  sources,
  poster,
  label,
  className,
}: {
  sources: { src: string; type: string }[];
  poster: string;
  label: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let loaded = false;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!loaded) {
            for (const s of sources) {
              const el = document.createElement("source");
              el.src = s.src;
              el.type = s.type;
              video.appendChild(el);
            }
            video.load();
            loaded = true;
          }
          if (!reduce) video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [sources]);

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
    />
  );
}
