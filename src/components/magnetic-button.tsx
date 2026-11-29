"use client";

import { useRef } from "react";

/** A link that leans toward the cursor (mouse only) and springs back on leave. */
export function MagneticLink({
  href,
  children,
  className,
  strength = 0.3,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  function onMove(e: React.PointerEvent<HTMLAnchorElement>) {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    el.style.transition = "transform 120ms linear";
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }

  function onLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.transition = "transform 700ms cubic-bezier(0.23, 1, 0.32, 1)";
    el.style.transform = "translate3d(0, 0, 0)";
  }

  return (
    <a ref={ref} href={href} onPointerMove={onMove} onPointerLeave={onLeave} className={className}>
      {children}
    </a>
  );
}
