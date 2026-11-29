"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";
import { site, whatsappLink } from "@/content/site";

/** Persistent call / WhatsApp bar on small screens, shown after the hero. */
export function MobileActionBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ type: "spring", stiffness: 300, damping: 32 }}
          className="fixed inset-x-0 bottom-0 z-40 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
        >
          <div className="flex gap-2 rounded-full border border-ink/10 bg-paper/90 p-1.5 shadow-lift backdrop-blur-xl">
            <a
              href={`tel:${site.phone.tel}`}
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-ink text-[0.95rem] font-semibold text-bone"
            >
              <Phone className="size-4" aria-hidden /> Call now
            </a>
            <a
              href={whatsappLink("Hello Dr. Asif Iqbal, I would like to book an appointment.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#1f8f5f] text-[0.95rem] font-semibold text-white"
            >
              <WhatsAppIcon className="size-4.5" /> WhatsApp
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
