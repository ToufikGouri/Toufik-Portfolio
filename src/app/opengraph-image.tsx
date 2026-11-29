import { renderOg, ogSize } from "@/lib/og";
import { site } from "@/lib/site";
import { isAvailable, availabilityLabel } from "@/lib/availability";

export const alt = `${site.name}, ${site.role}`;
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  return renderOg({
    eyebrow: isAvailable ? availabilityLabel : site.role,
    title: "Turning complex ideas into fast, polished products.",
    footer: "Product UI · Design systems",
  });
}
