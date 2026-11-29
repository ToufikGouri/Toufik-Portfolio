import { renderOg, ogSize } from "@/lib/og";

export const alt = "Blog by Toufik Gouri";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  return renderOg({ eyebrow: "Blog", title: "Things worth sharing.", footer: "Frontend Developer" });
}
