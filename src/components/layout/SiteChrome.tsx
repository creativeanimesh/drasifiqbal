"use client";

import { usePathname } from "next/navigation";

/** Header, footer and action bar: hidden on /links, the single-screen page opened by the printed QR card. */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  return usePathname() === "/links" ? null : children;
}
