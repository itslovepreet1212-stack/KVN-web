import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/content/site";

/** Social share card — composed from CSS and the supplied logo, no stock imagery. */
export const alt =
  "KVN Transport Inc — US for-hire motor carrier, USDOT 3530636, Lodi, California";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Hex translations of the locked Coral tokens, for satori (no oklch support). */
const paper = "#f9f4ef";
const ink = "#1d140d";
const steel = "#635c57";
const signal = "#c44132";

export default async function Image() {
  // The small logo keeps the ImageResponse bundle well under 500 KB.
  const logo = await readFile(join(process.cwd(), "public/brand/kvn-logo-sm.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: paper,
          color: ink,
          padding: 64,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 16, height: 16, background: signal }} />
            <div style={{ fontSize: 24, letterSpacing: 4, color: ink }}>{site.name.toUpperCase()}</div>
          </div>
          <div style={{ fontSize: 22, color: steel, letterSpacing: 1 }}>
            {`USDOT ${site.usdot}`}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", marginTop: 96 }}>
          <div style={{ fontSize: 24, letterSpacing: 4, color: signal }}>
            INTERSTATE GENERAL FREIGHT
          </div>
          <div
            style={{
              fontSize: 78,
              lineHeight: 1.04,
              fontWeight: 600,
              letterSpacing: -2,
              marginTop: 24,
              maxWidth: 980,
            }}
          >
            General freight,
          </div>
          <div
            style={{
              fontSize: 78,
              lineHeight: 1.04,
              fontWeight: 600,
              letterSpacing: -2,
              maxWidth: 980,
            }}
          >
            dispatched in-house.
          </div>
          <div style={{ width: 190, height: 4, background: signal, marginTop: 38 }} />
          <div style={{ fontSize: 28, color: steel, marginTop: 28 }}>
            {`${site.address.city}, ${site.address.region} · MC-${site.mc}`}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            marginTop: "auto",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <div
            style={{
              display: "flex",
              background: ink,
              padding: 12,
            }}
          >
            <img src={logoSrc} alt="" style={{ width: 176, height: 99, objectFit: "contain" }} />
          </div>
          <div style={{ fontSize: 20, color: steel, letterSpacing: 1 }}>
            VERIFY US · FMCSA PUBLIC RECORD
          </div>
        </div>
      </div>
    ),
    size,
  );
}
