"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { LangSwitch } from "@/components/layout/LangSwitch";
import { bn } from "@/content/bn";
import { locations, navLinks, site, specialties } from "@/content/site";
import { cn } from "@/lib/cn";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Sub-pages shown in the header dropdowns and the mobile menu. */
const SUBMENUS: Record<string, { href: string; label: string; hint?: string }[]> = {
  "/treatments": specialties.map((s) => ({ href: `/treatments/${s.slug}`, label: s.title, hint: s.kicker })),
  "/locations": locations.map((l) => ({
    href: `/locations/${l.slug}`,
    label: l.town,
    hint: l.byCall ? "Call for timing" : l.sessions.map((x) => x.days.join(", ")).join(" · "),
  })),
};

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const isBn = pathname === "/bn" || pathname.startsWith("/bn/");
  const links: readonly { href: string; label: string }[] = isBn ? bn.nav : navLinks;
  const home = isBn ? { href: "/bn", label: "হোম" } : { href: "/", label: "Home" };
  const bookHref = isBn ? "/bn#contact" : "/contact";

  // Close the mobile menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Lock scroll + close on Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={cn(
            "transition-[background-color,box-shadow,backdrop-filter] duration-500",
            scrolled || open
              ? "bg-bone/85 shadow-[0_1px_0_rgb(14_27_43/0.07)] backdrop-blur-xl backdrop-saturate-150"
              : "bg-transparent",
          )}
        >
          <nav
            aria-label="Primary"
            className={cn(
              "container-page flex items-center justify-between transition-[height] duration-500",
              scrolled ? "h-[4.5rem]" : "h-20 lg:h-24",
            )}
          >
            <Link href={home.href} aria-label="Dr. Asif Iqbal — home" onClick={() => setOpen(false)}>
              <Logo taglineClassName="hidden sm:block md:hidden xl:block" />
            </Link>

            <ul className="hidden items-center gap-0.5 md:flex lg:gap-1">
              {links.map((link) => {
                const sub = isBn ? undefined : SUBMENUS[link.href];
                return (
                  <li key={link.href} className="group relative">
                    <Link
                      href={link.href}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      aria-haspopup={sub ? "true" : undefined}
                      className={cn(
                        "relative inline-flex items-center gap-1 rounded-full px-2.5 py-2 text-[0.9rem] font-medium transition-colors lg:px-3.5 lg:text-[0.92rem]",
                        isActive(link.href) ? "text-ink" : "text-muted hover:text-ink",
                      )}
                    >
                      {link.label}
                      {sub && (
                        <ChevronDown
                          className="size-3.5 opacity-60 transition-transform duration-300 group-focus-within:rotate-180 group-hover:rotate-180"
                          aria-hidden
                        />
                      )}
                      {isActive(link.href) && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-x-3 -bottom-0.5 h-px bg-brass lg:inset-x-4"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                    </Link>
                    {sub && (
                      <div className="invisible absolute top-full left-1/2 w-72 -translate-x-1/2 translate-y-1 pt-3 opacity-0 transition-[opacity,transform,visibility] duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                        <ul className="overflow-hidden rounded-2xl border border-ink/10 bg-paper p-2 shadow-lift">
                          {sub.map((item) => (
                            <li key={item.href}>
                              <Link
                                href={item.href}
                                aria-current={pathname === item.href ? "page" : undefined}
                                className={cn(
                                  "block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-bone",
                                  pathname === item.href && "bg-bone",
                                )}
                              >
                                <span className="block text-[0.92rem] font-semibold text-ink">{item.label}</span>
                                {item.hint && <span className="block text-[0.75rem] text-muted">{item.hint}</span>}
                              </Link>
                            </li>
                          ))}
                          <li className="mt-1 border-t border-ink/10 pt-1">
                            <Link href={link.href} className="block rounded-xl px-3.5 py-2 text-[0.82rem] font-semibold text-pine hover:bg-bone">
                              View all {link.label.toLowerCase()} →
                            </Link>
                          </li>
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="flex shrink-0 items-center gap-1.5 whitespace-nowrap sm:gap-2">
              <LangSwitch />
              <a
                href={`tel:${site.phone.tel}`}
                className="hidden items-center gap-2 rounded-full px-3 py-2 text-[0.9rem] font-medium text-ink/80 transition-colors hover:text-pine 2xl:inline-flex"
              >
                <Phone className="size-4" aria-hidden />
                {site.phone.display}
              </a>
              <a
                href={`tel:${site.phone.tel}`}
                aria-label={isBn ? `কল করুন ${site.phone.display}` : `Call ${site.phone.display}`}
                className="hidden size-10 place-items-center rounded-full bg-ink text-bone transition-colors hover:bg-pine md:grid lg:hidden"
              >
                <Phone className="size-4" aria-hidden />
              </a>
              <Link
                href={bookHref}
                className="group hidden h-11 items-center gap-2 rounded-full bg-ink pr-2 pl-5 text-[0.9rem] font-semibold text-bone transition-colors duration-300 hover:bg-pine sm:inline-flex md:hidden lg:inline-flex"
              >
                {isBn ? "অ্যাপয়েন্টমেন্ট" : "Book Appointment"}
                <span className="grid size-7 place-items-center rounded-full bg-bone/10 transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className="grid size-11 place-items-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-white/60 md:hidden"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={open ? "x" : "menu"}
                    initial={{ rotate: -45, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 45, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {open ? <X className="size-5" /> : <Menu className="size-5" />}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-bone md:hidden"
          >
            <div className="container-page flex min-h-full flex-col pt-28 pb-10">
              <motion.ul
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } } }}
                className="flex flex-col"
              >
                {[home, ...links].map((link, i) => (
                  <motion.li
                    key={link.href}
                    variants={{
                      hidden: { opacity: 0, y: 16 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
                    }}
                    className="border-b border-ink/10"
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={(link.href === home.href ? pathname === home.href : isActive(link.href)) ? "page" : undefined}
                      className="flex items-baseline justify-between py-4 font-display text-[2rem] tracking-[-0.02em] text-ink"
                    >
                      {link.label}
                      <span className="font-sans text-xs font-semibold tracking-[0.2em] text-muted">
                        0{i + 1}
                      </span>
                    </Link>
                    {!isBn && SUBMENUS[link.href] && (
                      <div className="-mt-1 flex flex-wrap gap-2 pb-4">
                        {SUBMENUS[link.href].map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className={cn(
                              "rounded-full border px-3 py-1.5 text-[0.82rem] font-semibold",
                              pathname === item.href ? "border-ink bg-ink text-bone" : "border-ink/15 text-ink",
                            )}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.li>
                ))}
              </motion.ul>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.4, duration: 0.5, ease: EASE } }}
                className="mt-auto grid gap-3"
              >
                <Link
                  href={bookHref}
                  onClick={() => setOpen(false)}
                  className="flex h-14 items-center justify-center rounded-full bg-ink text-base font-semibold text-bone"
                >
                  {isBn ? "অ্যাপয়েন্টমেন্ট নিন" : "Book an Appointment"}
                </Link>
                <a
                  href={`tel:${site.phone.tel}`}
                  className="flex h-14 items-center justify-center gap-2 rounded-full border border-ink/15 text-base font-semibold text-ink"
                >
                  <Phone className="size-4" aria-hidden /> {site.phone.display}
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
