import { renderOg, ogSize } from "@/lib/og";

export const alt = "What Toufik Gouri builds with";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  return renderOg({ eyebrow: "Uses", title: "What I build with.", footer: "Frontend Developer" });
}
