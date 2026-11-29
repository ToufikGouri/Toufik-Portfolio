import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { slugify } from "@/lib/utils";

const components: MDXComponents = {
  // Section headings get ids so the side column (and shared links) can jump to them.
  h2: ({ children, ...props }) => (
    <h2 id={typeof children === "string" ? slugify(children) : undefined} {...props}>
      {children}
    </h2>
  ),
  a: ({ href = "", children, ...props }) => {
    if (href.startsWith("/") || href.startsWith("#")) {
      return (
        <Link href={href} {...props}>
          {children}
        </Link>
      );
    }
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
        <span className="sr-only"> (opens in new tab)</span>
      </a>
    );
  },
};

export function useMDXComponents(): MDXComponents {
  return components;
}
