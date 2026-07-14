"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Phone, MessageCircle, CalendarCheck, PhoneCall, X } from "lucide-react";
import { CONTACT } from "@/lib/constants";

const actions = [
  { label: "Book Consultation", href: "/contact", icon: CalendarCheck },
  { label: "WhatsApp Us", href: CONTACT.whatsapp, icon: MessageCircle, external: true },
  { label: "Call Now", href: CONTACT.phoneHref, icon: PhoneCall },
];

export default function FloatingContact() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="glass flex flex-col gap-1 rounded-2xl p-2 shadow-2xl shadow-black/40"
          >
            {actions.map((action) => (
              <a
                key={action.label}
                href={action.href}
                target={action.external ? "_blank" : undefined}
                rel={action.external ? "noopener noreferrer" : undefined}
                className="flex items-center gap-3 whitespace-nowrap rounded-xl px-4 py-3 text-sm font-medium text-cream-100 transition-colors hover:bg-gold-500/10 hover:text-gold-400"
              >
                <action.icon className="h-4 w-4 text-gold-400" aria-hidden />
                {action.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close contact menu" : "Open contact menu"}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-b from-gold-400 to-gold-600 text-charcoal-950 shadow-[var(--shadow-gold)]"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? "close" : "phone"}
            initial={{ opacity: 0, rotate: -45 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: 45 }}
            transition={{ duration: 0.2 }}
          >
            {open ? <X className="h-5 w-5" /> : <Phone className="h-5 w-5" />}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
