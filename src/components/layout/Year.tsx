"use client";

import { useSyncExternalStore } from "react";

const SITE_LAUNCH_YEAR = 2026;
const noopSubscribe = () => () => {};

/** Current year on the client; the launch year in the prerendered HTML. */
export function Year() {
  const year = useSyncExternalStore(
    noopSubscribe,
    () => new Date().getFullYear(),
    () => SITE_LAUNCH_YEAR,
  );
  return <span>{year}</span>;
}
