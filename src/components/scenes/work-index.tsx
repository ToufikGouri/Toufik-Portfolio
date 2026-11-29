import Link from "next/link";
import type { Work } from "@/lib/site";
import { WorkArt } from "@/components/work-art";

/**
 * Numbered project rows. On hover or keyboard focus (wide screens with a mouse),
 * the other rows dim and this row's preview slides in, pinned to the row's right side.
 * It is anchored to the row, not the cursor, so it can never drift or jump.
 * On touch screens the artwork shows inline instead. Pure CSS, no JavaScript.
 */
export function WorkIndex({ items }: { items: Work[] }) {
  return (
    <ol className="work-list border-b border-border">
      {items.map((item, i) => (
        <li key={item.slug} className="work-row relative border-t border-border transition-opacity duration-300">
          <Link
            href={`/work/${item.slug}`}
            className="group grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 py-7 sm:grid-cols-[4rem_1fr_auto] sm:py-9"
          >
            <span className="font-mono text-sm text-muted tabular-nums">0{i + 1}</span>
            <span>
              <span className="block text-step-4 leading-[1] tracking-[-0.035em] transition-colors duration-300 group-hover:text-brand-text group-focus-visible:text-brand-text">
                {item.title}
              </span>
              <span className="mt-3 block max-w-[52ch] text-[0.9375rem] leading-relaxed text-muted">
                {item.summary}
              </span>
              <WorkArt kind={item.art} uid="inline" className="mt-6 w-full max-w-md rounded-xl sm:hidden" />
            </span>
            <span className="col-start-2 mt-4 flex items-center gap-3 text-sm text-muted transition-opacity duration-300 sm:col-start-3 sm:mt-0 sm:text-right lg:group-hover:opacity-0 lg:group-focus-visible:opacity-0">
              <span>
                {item.company} · <span className="tabular-nums">{item.year}</span>
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                →
              </span>
            </span>

            {/* Row-anchored preview (decorative) */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-0 z-10 hidden w-[19rem] -translate-y-1/2 translate-x-4 rotate-[-2deg] opacity-0 transition-[opacity,translate,rotate] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0 group-hover:rotate-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:rotate-0 group-focus-visible:opacity-100 motion-reduce:translate-x-0 motion-reduce:rotate-0 lg:[@media(hover:hover)]:block"
            >
              <WorkArt
                kind={item.art}
                uid="preview"
                className="w-full rounded-2xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]"
              />
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
