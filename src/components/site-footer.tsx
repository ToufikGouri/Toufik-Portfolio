import Link from "next/link";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { LocalTime } from "@/components/local-time";

/**
 * The one footer for every page: local time, credit, and the small links.
 * Email lives in the "Let's work together" block above it, not here.
 */
export function SiteFooter({ className = "mt-32" }: { className?: string }) {
  return (
    <footer className={cn("mx-auto w-full max-w-[90rem] px-5 pb-8 sm:px-10", className)}>
      <div className="flex flex-col gap-4 border-t border-border pt-6 text-[0.8125rem] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          Local time <LocalTime timeZone={site.timezone} label={site.timezoneLabel} /> · {site.city}
        </p>
        <p className="order-last sm:order-none">Designed and built by {site.name}.</p>
        <ul className="flex gap-5">
          <li>
            <a
              href={site.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-200 hover:text-foreground"
            >
              GitHub<span className="sr-only"> (opens in new tab)</span>
            </a>
          </li>
          <li>
            <a
              href={site.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-200 hover:text-foreground"
            >
              LinkedIn<span className="sr-only"> (opens in new tab)</span>
            </a>
          </li>
          <li>
            <Link href="/blog" className="transition-colors duration-200 hover:text-foreground">
              Blog
            </Link>
          </li>
          <li>
            <Link href="/uses" className="transition-colors duration-200 hover:text-foreground">
              Uses
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
