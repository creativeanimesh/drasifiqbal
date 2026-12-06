import { readFile } from "node:fs/promises";
import path from "node:path";

/** Logo v2 mark as a PNG data URI, for server-rendered images (OG / Twitter cards). */
export async function markDataUri(variant: "light" | "dark" = "light") {
  const file = variant === "light" ? "logo-mark-light.png" : "logo-mark.png";
  const png = await readFile(path.join(process.cwd(), "public/brand", file));
  return `data:image/png;base64,${png.toString("base64")}`;
}
