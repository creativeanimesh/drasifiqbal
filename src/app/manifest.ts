import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dr. Asif Iqbal — Orthopaedic Surgeon",
    short_name: "Dr. Asif Iqbal",
    description: "Consultant Orthopaedic Surgeon in Malda, West Bengal.",
    start_url: "/",
    display: "standalone",
    background_color: "#f6f2eb",
    theme_color: "#0e1b2b",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/apple-icon", type: "image/png", sizes: "180x180" },
    ],
  };
}
