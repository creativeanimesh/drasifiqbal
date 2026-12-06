"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

/** EN / বাংলা toggle. The Bengali site lives at /bn. */
export function LangSwitch({ className }: { className?: string }) {
  const pathname = usePathname();
  const isBn = pathname === "/bn" || pathname.startsWith("/bn/");
  const item = "grid h-7 min-w-8 place-items-center rounded-full px-2 text-[0.74rem] sm:h-8 sm:min-w-10 sm:px-2.5 sm:text-[0.78rem] font-semibold transition-colors";
  return (
    <div
      role="group"
      aria-label="Language / ভাষা"
      className={cn("inline-flex items-center rounded-full border border-ink/15 bg-white/60 p-0.5 backdrop-blur", className)}
    >
      <Link
        href="/"
        hrefLang="en"
        lang="en"
        aria-current={!isBn ? "true" : undefined}
        className={cn(item, !isBn ? "bg-ink text-bone" : "text-ink/70 hover:text-ink")}
      >
        EN
      </Link>
      <Link
        href="/bn"
        hrefLang="bn"
        lang="bn"
        aria-current={isBn ? "true" : undefined}
        className={cn(item, isBn ? "bg-ink text-bone" : "text-ink/70 hover:text-ink")}
      >
        বাংলা
      </Link>
    </div>
  );
}
