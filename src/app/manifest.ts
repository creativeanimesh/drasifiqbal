import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dr. Asif Iqbal — Joint Replacement & Arthroscopic Surgeon",
    short_name: "Dr. Asif Iqbal",
    description: "Joint Replacement & Arthroscopic Surgeon in Malda, West Bengal.",
    start_url: "/",
    display: "standalone",
    background_color: "#f6f2eb",
    theme_color: "#0e1b2b",
    icons: [
      { src: "/brand/icon-192.png", type: "image/png", sizes: "192x192" },
      { src: "/brand/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
  };
}
