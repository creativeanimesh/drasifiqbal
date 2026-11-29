import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0e1b2b" }}>
        <svg width="120" height="120" viewBox="0 0 48 48">
          <g transform="translate(1.2 0)">
            <g stroke="#f6f2eb" fill="none" strokeLinecap="round" strokeWidth="3.6">
              <path d="M10 41 L27 7" />
              <path d="M34 7 V20.5" />
              <path d="M34 34.5 V41" />
              <path d="M17.6 27.5 H27.6" strokeWidth="2.4" />
            </g>
            <circle cx="34" cy="27.5" r="3.6" fill="#c9a06a" />
          </g>
        </svg>
      </div>
    ),
    size,
  );
}
