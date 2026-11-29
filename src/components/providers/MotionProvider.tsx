"use client";

import { MotionConfig } from "framer-motion";

/** Honour the user's OS-level reduced-motion preference everywhere. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
