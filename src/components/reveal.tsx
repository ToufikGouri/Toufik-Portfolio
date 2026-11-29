"use client";

import { useEffect, useRef } from "react";

/**
 * Reveals its children once, the first time they come into view.
 * Children opt in with `data-r` and stagger with `style={{ "--i": n }}`.
 * It is not tied to scroll position, so it never slows a fast scroll.
 */
export function Reveal({
  as: Tag = "div",
  className,
  children,
  threshold = 0.2,
  ...props
}: {
  as?: "div" | "section" | "ol" | "ul" | "header";
  className?: string;
  children: React.ReactNode;
  threshold?: number;
} & React.HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.setAttribute("data-inview", "");
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return (
    // @ts-expect-error -- polymorphic ref is fine for these intrinsic elements
    <Tag ref={ref} data-reveal="" className={className} {...props}>
      {children}
    </Tag>
  );
}

