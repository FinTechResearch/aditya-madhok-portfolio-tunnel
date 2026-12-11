import { ImageResponse } from "next/og";
import { SITE, SITE_URL } from "@/lib/site";

export const alt = SITE.ogAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          overflow: "hidden",
          backgroundColor: "#030308",
          color: "#e8ecf4",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -180,
            right: -120,
            width: 520,
            height: 520,
            borderRadius: 9999,
            background: "rgba(0, 229, 255, 0.16)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -220,
            left: -140,
            width: 560,
            height: 560,
            borderRadius: 9999,
            background: "rgba(139, 123, 255, 0.16)",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 20,
            letterSpacing: 6,
            color: "#00e5ff",
          }}
        >
          <span>PORTFOLIO — TUNNEL EDITION</span>
          <span style={{ color: "#8b7bff" }}>NOTICE · BUILD · SHIP</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 0.92 }}>
            <span style={{ fontSize: 132, fontWeight: 700, letterSpacing: -2 }}>ADITYA</span>
            <span style={{ fontSize: 132, fontWeight: 700, letterSpacing: -2, color: "#00e5ff" }}>
              MADHOK
            </span>
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 26,
              letterSpacing: 8,
              color: "#8b7bff",
            }}
          >
            PYTHON · SQLITE3 · WEB APPS
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(232, 236, 244, 0.2)",
            paddingTop: 22,
            fontSize: 20,
            letterSpacing: 3,
            color: "rgba(232, 236, 244, 0.7)",
          }}
        >
          <span>{SITE_URL.replace(/^https?:\/\//, "")}</span>
          <span style={{ color: "#00e5ff" }}>SCROLL TO ENTER</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
