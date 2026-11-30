"use client";

import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          background: "#fbfaf7",
          color: "#1c1b19",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <main style={{ maxWidth: "36rem", padding: "4rem 1.25rem" }}>
          <p
            style={{
              fontFamily: "ui-monospace, monospace",
              fontSize: "11px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            Error
          </p>
          <h1 style={{ fontSize: "2rem", fontWeight: 600, margin: "0.75rem 0 0" }}>
            The site hit a problem.
          </h1>
          <p style={{ lineHeight: 1.6, marginTop: "1rem" }}>
            Refresh the page, or return home and try again. If it keeps happening, email info@miqode.com.
          </p>
          {error.digest ? (
            <p style={{ fontSize: "0.875rem", marginTop: "0.75rem" }}>
              Reference: {error.digest}
            </p>
          ) : null}
          <div style={{ display: "flex", gap: "0.75rem", marginTop: "1.5rem" }}>
            <button
              type="button"
              onClick={() => reset()}
              style={{
                background: "#1c1b19",
                color: "#fbfaf7",
                border: 0,
                borderRadius: "0.375rem",
                padding: "0.7rem 1rem",
                font: "inherit",
              }}
            >
              Try again
            </button>
            <Link
              href="/"
              style={{
                color: "#1c1b19",
                border: "1px solid #e4e0d8",
                borderRadius: "0.375rem",
                padding: "0.7rem 1rem",
                textDecoration: "none",
              }}
            >
              Home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
