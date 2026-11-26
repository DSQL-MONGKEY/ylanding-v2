"use client";

export default function GlobalError({
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="id">
      <body style={{ margin: 0, background: "#FFFFFF", color: "#0F2740", fontFamily: "Arial, Helvetica, sans-serif" }}>
        <main style={{ minHeight: "100svh", display: "grid", placeItems: "center", padding: "2rem" }}>
          <div style={{ maxWidth: "32rem" }}>
            <p style={{ fontSize: "0.75rem", color: "#0F2740", margin: 0 }}>Yellow Fiber</p>
            <h1 style={{ fontSize: "2.5rem", lineHeight: 1, letterSpacing: "-0.05em", margin: "1rem 0" }}>
              Aplikasi belum bisa dimuat.
            </h1>
            <p style={{ color: "#5B6675", lineHeight: 1.7, margin: "0 0 1.5rem" }}>
              Coba muat ulang halaman. Jika masalah berlanjut, hubungi Pusat Kontak.
            </p>
            <button
              type="button"
              onClick={reset}
              style={{
                minHeight: "3rem",
                border: 0,
                borderRadius: "999px",
                padding: "0 1.5rem",
                background: "#FFCC03",
                color: "#0F2740",
                fontWeight: 500,
                cursor: "pointer"
              }}
            >
              Muat ulang
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
