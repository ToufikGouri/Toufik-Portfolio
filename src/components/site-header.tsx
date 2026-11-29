"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

// No "About": it sits right under the hero, one scroll away, and the name already goes home.
const nav = [
  { href: "/#work", label: "Work" },
  { href: "/blog", label: "Blog" },
  { href: "/#contact", label: "Contact" },
];

type State = "top" | "pinned" | "hidden";

/**
 * Hides while you read downwards, comes back the moment you scroll up.
 * - At the very top it is transparent and sits over the page, as before.
 * - Once scrolled, it gets a blurred background and a hairline so it reads over any section.
 * - It always shows while one of its links has keyboard focus.
 * - Reduced-motion users get an instant show/hide, no slide.
 */
export function SiteHeader() {
  const [state, setState] = useState<State>("top");
  const pathname = usePathname();

  useEffect(() => {
    // Scroll events already fire at most once per frame, and setState with an
    // unchanged value is a no-op, so no extra throttling is needed.
    let lastY = window.scrollY;

    const update = () => {
      const y = window.scrollY;
      const delta = y - lastY;

      if (y <= 8) {
        setState("top");
        lastY = y;
        return;
      }
      // Ignore tiny jitters (trackpads, mobile toolbars).
      if (Math.abs(delta) < 6) return;

      setState(delta > 0 && y > 80 ? "hidden" : "pinned");
      lastY = y;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      data-state={state}
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-[translate,background-color,border-color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
        state === "top"
          ? "border-transparent"
          : "border-border bg-background/75 backdrop-blur-md",
        state === "hidden" &&
          "-translate-y-full has-[:focus-visible]:translate-y-0",
      )}
    >
      <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between px-5 sm:h-20 sm:px-10">
        <Link
          href="/"
          onClick={(e) => {
            // On the home page the name takes you back to the top (smoothly, unless
            // reduced motion is on: the page's CSS scroll-behavior decides).
            if (pathname !== "/") return;
            e.preventDefault();
            window.scrollTo({ top: 0 });
            if (window.location.hash) history.replaceState(null, "", "/");
          }}
          className="inline-flex min-h-11 items-center text-sm font-medium tracking-[-0.01em] transition-colors duration-200 hover:text-brand-text"
        >
          {site.name}
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-1">
          <ul className="flex items-center">
            {nav.map((item) => {
              const current =
                item.href === "/blog" && pathname.startsWith("/blog");
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    onClick={(e) => {
                      // Next.js ignores a click on the hash you're already at, so on the home page
                      // section links scroll themselves: every click lands, even a repeated one.
                      // scrollIntoView honours the CSS smooth scrolling and each section's scroll margin.
                      if (pathname !== "/" || !item.href.startsWith("/#"))
                        return;
                      const target = document.getElementById(
                        item.href.slice(2),
                      );
                      if (!target) return;
                      e.preventDefault();
                      target.scrollIntoView();
                      const hash = item.href.slice(1);
                      if (window.location.hash !== hash)
                        history.pushState(null, "", hash);
                    }}
                    className={cn(
                      "inline-flex h-11 items-center px-2.5 text-sm transition-colors duration-200 hover:text-foreground",
                      current ? "text-foreground" : "text-muted",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
