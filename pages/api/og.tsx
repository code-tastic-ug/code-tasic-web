import { ImageResponse } from "next/og";

export const config = { runtime: "edge" };

export default function handler() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#F8FAFC",
          color: "#0F172A",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 40, fontWeight: 700, letterSpacing: "0.06em", color: "#62CD92" }}>
          codetastic
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.05, maxWidth: 1000 }}>
            KI, die in Ihrem Betrieb wirklich ankommt.
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#475569" }}>
            KI-Lösungen für den Mittelstand · Kelkheim bei Frankfurt
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
