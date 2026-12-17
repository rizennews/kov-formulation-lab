"use client";

import Link from "next/link";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", background: "#f0f0ec", color: "#472000" }}>
        <main style={{ maxWidth: 900, margin: "0 auto", padding: "80px 24px" }}>
          <p style={{ fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", color: "#48433d" }}>Error 500</p>
          <h1 style={{ fontSize: "clamp(2rem,5vw,3.5rem)", lineHeight: 1.05, margin: "16px 0 0" }}>Something went wrong</h1>
          <p style={{ marginTop: 20, color: "#48433d", maxWidth: 480 }}>An unexpected error occurred. Please try again.</p>
          <div style={{ marginTop: 32, display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button onClick={reset} style={{ background: "#472000", color: "#f0f0ec", border: 0, padding: "14px 24px", borderRadius: 999, cursor: "pointer" }}>Try again</button>
            <Link href="/" style={{ border: "1px solid #472000", color: "#472000", padding: "14px 24px", borderRadius: 999, textDecoration: "none" }}>Back to home</Link>
          </div>
        </main>
      </body>
    </html>
  );
}
