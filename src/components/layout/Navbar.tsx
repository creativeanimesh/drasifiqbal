"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { navLinks, site } from "@/content/site";
import { cn } from "@/lib/cn";

const EASE = [0.22, 1, 0.36, 1] as const;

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
            <Link href="/" aria-label="Dr. Asif Iqbal — home" onClick={() => setOpen(false)}>
              <Logo />
            </Link>

            <ul className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={cn(
                      "relative rounded-full px-4 py-2 text-[0.92rem] font-medium transition-colors",
                      isActive(link.href) ? "text-ink" : "text-muted hover:text-ink",
                    )}
                  >
                    {link.label}
                    {isActive(link.href) && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-4 -bottom-0.5 h-px bg-brass"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              <a
                href={`tel:${site.phone.tel}`}
                className="hidden items-center gap-2 rounded-full px-3 py-2 text-[0.9rem] font-medium text-ink/80 transition-colors hover:text-pine xl:inline-flex"
              >
                <Phone className="size-4" aria-hidden />
                {site.phone.display}
              </a>
              <Link
                href="/contact"
                className="group hidden h-11 items-center gap-2 rounded-full bg-ink pr-2 pl-5 text-[0.9rem] font-semibold text-bone transition-colors duration-300 hover:bg-pine sm:inline-flex"
              >
                Book Appointment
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
                className="grid size-11 place-items-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-white/60 lg:hidden"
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
            className="fixed inset-0 z-40 bg-bone lg:hidden"
          >
            <div className="container-page flex h-full flex-col pt-28 pb-10">
              <motion.ul
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } } }}
                className="flex flex-col"
              >
                {[{ href: "/", label: "Home" }, ...navLinks].map((link, i) => (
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
                      aria-current={(link.href === "/" ? pathname === "/" : isActive(link.href)) ? "page" : undefined}
                      className="flex items-baseline justify-between py-4 font-display text-[2rem] tracking-[-0.02em] text-ink"
                    >
                      {link.label}
                      <span className="font-sans text-xs font-semibold tracking-[0.2em] text-muted">
                        0{i + 1}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.4, duration: 0.5, ease: EASE } }}
                className="mt-auto grid gap-3"
              >
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="flex h-14 items-center justify-center rounded-full bg-ink text-base font-semibold text-bone"
                >
                  Book an Appointment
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
