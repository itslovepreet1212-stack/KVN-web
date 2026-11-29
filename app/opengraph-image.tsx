import { ImageResponse } from "next/og";
import { site } from "@/content/site";

/** Social share card — composed from precision geometry and verified FMCSA data. */
export const alt =
  "KVN Transport Inc — US for-hire motor carrier, USDOT 3530636, Lodi, California";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const obsidian = "#08090C";
const graphite = "#12141B";
const ink = "#F7F6F2";
const muted = "#9FA5B2";
const crimson = "#EF473A";
const amber = "#F0AD3C";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: `radial-gradient(circle at 88% 18%, rgba(239, 71, 58, 0.20) 0%, transparent 45%), linear-gradient(135deg, ${obsidian} 0%, ${graphite} 100%)`,
          color: ink,
          padding: 64,
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Top bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "10px 18px",
                borderRadius: 10,
                background: "#0B0D13",
                border: "1px solid rgba(255,255,255,0.18)",
                fontSize: 24,
                fontWeight: 800,
                letterSpacing: 3,
                color: ink,
              }}
            >
              KVN
            </div>
            <div style={{ fontSize: 22, letterSpacing: 3, color: ink, fontWeight: 600 }}>
              {site.legalName}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "8px 18px",
              borderRadius: 999,
              border: "1px solid rgba(240, 173, 60, 0.35)",
              background: "rgba(240, 173, 60, 0.10)",
              fontSize: 20,
              color: amber,
              letterSpacing: 1,
            }}
          >
            {`USDOT ${site.usdot} · MC-${site.mc}`}
          </div>
        </div>

        {/* Main title */}
        <div style={{ display: "flex", flexDirection: "column", marginTop: 76 }}>
          <div style={{ fontSize: 20, letterSpacing: 4, color: amber, fontWeight: 600 }}>
            AUTHORIZED INTERSTATE FOR-HIRE CARRIER
          </div>
          <div
            style={{
              fontSize: 72,
              lineHeight: 1.04,
              fontWeight: 700,
              letterSpacing: -2,
              marginTop: 22,
              maxWidth: 1020,
            }}
          >
            Interstate freight,
          </div>
          <div
            style={{
              fontSize: 72,
              lineHeight: 1.04,
              fontWeight: 700,
              letterSpacing: -2,
              maxWidth: 1020,
            }}
          >
            based in Lodi, CA.
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginTop: 34,
            }}
          >
            <div style={{ width: 120, height: 4, borderRadius: 999, background: crimson }} />
            <div style={{ width: 32, height: 4, borderRadius: 999, background: amber }} />
          </div>
        </div>

        {/* Footer strip */}
        <div
          style={{
            display: "flex",
            marginTop: "auto",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 28,
          }}
        >
          <div style={{ fontSize: 24, color: muted }}>
            {`${site.address.display} · ${site.phone.display}`}
          </div>
          <div style={{ fontSize: 20, color: ink, letterSpacing: 2 }}>
            {`USDOT ${site.usdot} · MC-${site.mc}`}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
