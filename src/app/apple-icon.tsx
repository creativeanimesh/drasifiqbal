import { ImageResponse } from "next/og";
import { markDataUri } from "@/lib/brand-svg";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0e1b2b" }}>
        { }
        <img src={markDataUri("#f6f2eb", "#c9a06a")} width={124} height={124} alt="" style={{ marginTop: -6 }} />
      </div>
    ),
    size,
  );
}
