import fs from "node:fs";
import path from "node:path";
import type { MDXContent } from "mdx/types";
import { slugify } from "@/lib/utils";

export type Collection = "blog" | "work";

export type PostMeta = {
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  type: "case-study" | "note";
  nda?: boolean;
};

export type Post = PostMeta & { slug: string };

const root = path.join(process.cwd(), "src", "content");

export function getSlugs(collection: Collection) {
  return fs
    .readdirSync(path.join(root, collection))
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

async function load(collection: Collection, slug: string) {
  const mod =
    collection === "work"
      ? await import(`@/content/work/${slug}.mdx`)
      : await import(`@/content/blog/${slug}.mdx`);
  return mod as { default: MDXContent; metadata: PostMeta };
}

export async function getPosts(collection: Collection): Promise<Post[]> {
  const posts = await Promise.all(
    getSlugs(collection).map(async (slug) => ({ slug, ...(await load(collection, slug)).metadata })),
  );
  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPost(collection: Collection, slug: string) {
  if (!getSlugs(collection).includes(slug)) return null;
  const mod = await load(collection, slug);
  return { slug, Content: mod.default, ...mod.metadata };
}

/**
 * Reading time and the "## " headings of a post, read from its source file,
 * for the side column. Headings get matching ids in mdx-components.tsx.
 */
export function getOutline(collection: Collection, slug: string) {
  const source = fs
    .readFileSync(path.join(root, collection, `${slug}.mdx`), "utf8")
    .replace(/^export const metadata[\s\S]*?\n};\n/, "");
  const words = source.split(/\s+/).filter(Boolean).length;
  const headings = [...source.matchAll(/^## (.+)$/gm)].map((m) => {
    const text = m[1].trim();
    return { text, id: slugify(text) };
  });
  return { minutes: Math.max(1, Math.round(words / 220)), headings };
}
