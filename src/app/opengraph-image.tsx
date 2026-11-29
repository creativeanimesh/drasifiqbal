import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Dr. Asif Iqbal — Consultant Orthopaedic Surgeon, Malda";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(path.join(process.cwd(), "public/images/dr-asif-iqbal-studio-portrait.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f6f2eb", fontFamily: "Georgia, serif" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 56px 56px 72px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <svg width="56" height="56" viewBox="0 0 48 48">
              <rect width="48" height="48" rx="11" fill="#0e1b2b" />
              <g transform="translate(4.2 4.2) scale(0.82)"><g transform="translate(1.2 0)">
            <g stroke="#f6f2eb" fill="none" strokeLinecap="round" strokeWidth="3.6">
              <path d="M10 41 L27 7" />
              <path d="M34 7 V20.5" />
              <path d="M34 34.5 V41" />
              <path d="M17.6 27.5 H27.6" strokeWidth="2.4" />
            </g>
            <circle cx="34" cy="27.5" r="3.6" fill="#c9a06a" />
          </g></g>
            </svg>
            <div style={{ fontSize: 18, letterSpacing: 4, color: "#1e5b57", fontFamily: "sans-serif", fontWeight: 700 }}>
              DRASIFIQBAL.IN
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 76, color: "#0e1b2b", letterSpacing: -2, lineHeight: 1 }}>Dr. Asif Iqbal</div>
            <div style={{ marginTop: 18, fontSize: 30, color: "#1e5b57", fontStyle: "italic" }}>
              Consultant Orthopaedic Surgeon
            </div>
            <div style={{ marginTop: 26, fontSize: 22, color: "#5d6877", fontFamily: "sans-serif", lineHeight: 1.5 }}>
              MBBS (WBUHS) · MS Orthopaedics (Delhi)
            </div>
            <div style={{ fontSize: 22, color: "#5d6877", fontFamily: "sans-serif", lineHeight: 1.5 }}>
              Trauma · Arthroscopy · Arthroplasty · Spine
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 22, color: "#0e1b2b", fontFamily: "sans-serif", fontWeight: 700 }}>
            Malda · Samsi · Chanchal   |   +91 76999 68449
          </div>
        </div>
        <div style={{ width: 470, height: "100%", display: "flex", position: "relative" }}>
          { }
          <img src={src} alt="" width={470} height={630} style={{ objectFit: "cover", objectPosition: "50% 15%" }} />
        </div>
      </div>
    ),
    size,
  );
}
