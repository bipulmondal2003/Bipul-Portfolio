import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #0d1420 0%, #141d2d 100%)",
          color: "#e8edf5",
        }}
      >
        <svg width="1056" height="150" viewBox="0 0 1056 150">
          <path
            d="M0 120 L220 120 L330 40 L560 40 L650 100 L1056 100"
            fill="none"
            stroke="#4fd1c5"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <circle cx="0" cy="120" r="12" fill="#ffb547" />
          <circle cx="330" cy="40" r="9" fill="#4fd1c5" />
          <circle cx="650" cy="100" r="9" fill="#4fd1c5" />
          <circle cx="1056" cy="100" r="12" fill="#ffb547" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 124, fontWeight: 800, letterSpacing: -5, lineHeight: 1 }}>
            {site.name}
          </div>
          <div style={{ fontSize: 40, color: "#8d9bb3", marginTop: 24 }}>
            {`${site.role}. AI products and real-time systems.`}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
