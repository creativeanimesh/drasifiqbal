import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { markDataUri } from "@/lib/brand-svg";

export const alt = "Dr. Asif Iqbal — Joint Replacement & Arthroscopic Surgeon, Malda";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(path.join(process.cwd(), "public/images/dr-asif-iqbal-studio-portrait.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
  const mark = await markDataUri("light");

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f6f2eb", fontFamily: "Georgia, serif" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 56px 56px 72px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <img src={mark} width={84} height={84} alt="" />
            <div style={{ fontSize: 18, letterSpacing: 4, color: "#1e5b57", fontFamily: "sans-serif", fontWeight: 700 }}>
              DRASIFIQBAL.IN
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 76, color: "#0e1b2b", letterSpacing: -2, lineHeight: 1 }}>Dr. Asif Iqbal</div>
            <div style={{ marginTop: 18, fontSize: 30, color: "#1e5b57", fontStyle: "italic" }}>
              Joint Replacement & Arthroscopic Surgeon
            </div>
            <div style={{ marginTop: 26, fontSize: 22, color: "#5d6877", fontFamily: "sans-serif", lineHeight: 1.5 }}>
              MBBS (WBUHS) · MS Orthopaedics (Delhi) · Reg. No. 79143
            </div>
            <div style={{ fontSize: 22, color: "#5d6877", fontFamily: "sans-serif", lineHeight: 1.5 }}>
              Trauma · Arthroscopy · Arthroplasty · Spine
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 22, color: "#0e1b2b", fontFamily: "sans-serif", fontWeight: 700 }}>
            DMR Mercy Hospital, Malda   |   +91 76999 68449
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
