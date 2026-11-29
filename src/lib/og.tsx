import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };

const fontDir = join(process.cwd(), "src", "assets", "fonts");

// Same palette as the site's dark theme, as hex for the OG renderer.
const ink = "#f4f2f8";
const muted = "#a29db0";
const paper = "#121016";
const violet = "#7f22fe";

// Read once at module load so the images can be prerendered at build time.
const [regular, medium, mono] = await Promise.all([
  readFile(join(fontDir, "Geist-Regular.ttf")),
  readFile(join(fontDir, "Geist-Medium.ttf")),
  readFile(join(fontDir, "GeistMono-Regular.ttf")),
]);

export async function renderOg({ eyebrow, title, footer }: { eyebrow: string; title: string; footer?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: paper,
          color: ink,
          padding: "72px 80px",
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: "Geist Mono", fontSize: 22, color: muted, letterSpacing: "0.06em", textTransform: "uppercase" }}>
          <div style={{ width: 12, height: 12, borderRadius: 999, background: violet }} />
          {eyebrow}
        </div>
        <div style={{ display: "flex", fontSize: title.length > 48 ? 64 : 84, fontWeight: 500, letterSpacing: "-0.03em", lineHeight: 1.05, maxWidth: 1000 }}>
          {title}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: 26, color: muted }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span style={{ color: ink, fontWeight: 500 }}>{site.name}</span>
            <span>{footer ?? site.role}</span>
          </div>
          <span style={{ fontFamily: "Geist Mono", fontSize: 22 }}>{site.url.replace("https://", "")}</span>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Geist", data: regular, weight: 400, style: "normal" },
        { name: "Geist", data: medium, weight: 500, style: "normal" },
        { name: "Geist Mono", data: mono, weight: 400, style: "normal" },
      ],
    },
  );
}
