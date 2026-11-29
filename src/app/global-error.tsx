"use client"; // Error boundaries must be Client Components.

import { useEffect } from "react";

/**
 * Last resort: replaces the whole page if the root layout itself fails.
 * It renders its own document, so the site's stylesheet and fonts aren't
 * available. The colours are inlined to match the dark theme.
 */
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100svh",
          display: "grid",
          placeItems: "center",
          background: "#121016",
          color: "#f4f2f8",
          fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
          padding: "0 20px",
        }}
      >
        <title>Something went wrong · Toufik Gouri</title>
        <main style={{ maxWidth: 560 }}>
          <p
            style={{
              fontFamily: "ui-monospace, 'Cascadia Mono', monospace",
              fontSize: 12,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "#a29db0",
              margin: 0,
            }}
          >
            Error
          </p>
          <h1 style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontWeight: 400, fontSize: 48, lineHeight: 1, margin: "16px 0 0" }}>
            Something <em style={{ color: "#b79cff" }}>went wrong.</em>
          </h1>
          <p style={{ color: "#a29db0", fontSize: 18, lineHeight: 1.5, margin: "24px 0 0" }}>
            The page couldn’t load. Trying again usually fixes it.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 32 }}>
            <button
              type="button"
              onClick={() => retry()}
              style={{
                height: 48,
                padding: "0 24px",
                borderRadius: 999,
                border: 0,
                background: "#7f22fe",
                color: "#fff",
                font: "inherit",
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              Try again
            </button>
            {/* A plain link on purpose: a full reload is the surest recovery here. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              style={{
                height: 48,
                padding: "0 24px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.12)",
                color: "inherit",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                fontWeight: 500,
              }}
            >
              Back home →
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
