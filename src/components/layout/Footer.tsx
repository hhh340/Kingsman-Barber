import Link from "next/link";
import { Scissors, MapPin, Phone, Mail } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/icons/BrandIcons";
import Container from "@/components/ui/Container";
import { NAV_LINKS, CONTACT, HOURS, SITE_NAME } from "@/lib/constants";
import { services } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-cream-100/10 bg-charcoal-900">
      <Container className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-5">
        <div className="sm:col-span-2 lg:col-span-2">
          <Link href="/" className="font-display flex items-center gap-2.5 text-xl text-cream-100">
            <Scissors className="h-5 w-5 text-gold-400" strokeWidth={1.75} aria-hidden />
            <span>
              Kingsman<span className="text-gold-400"> Barber Co.</span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-stone-400">
            A premium grooming house for the modern gentleman — precision cuts, timeless
            technique, and an experience worth returning for.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kingsman Barber Co. on Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cream-100/15 text-cream-200 transition-colors hover:border-gold-400 hover:text-gold-400"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={CONTACT.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kingsman Barber Co. on Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cream-100/15 text-cream-200 transition-colors hover:border-gold-400 hover:text-gold-400"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <nav aria-label="Footer navigation">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            Explore
          </h3>
          <ul className="mt-5 space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-stone-400 transition-colors hover:text-cream-100"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services navigation">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            Services
          </h3>
          <ul className="mt-5 space-y-3">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services#${s.slug}`}
                  className="text-sm text-stone-400 transition-colors hover:text-cream-100"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            Visit Us
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-stone-400">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" aria-hidden />
              <span>{CONTACT.address.line1}<br />{CONTACT.address.line2}</span>
            </li>
            <li className="flex gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" aria-hidden />
              <a href={CONTACT.phoneHref} className="hover:text-cream-100">{CONTACT.phone}</a>
            </li>
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" aria-hidden />
              <a href={`mailto:${CONTACT.email}`} className="hover:text-cream-100">{CONTACT.email}</a>
            </li>
          </ul>
          <div className="mt-5 space-y-1 border-t border-cream-100/10 pt-4 text-xs text-stone-500">
            {HOURS.slice(0, 3).map((h) => (
              <div key={h.day} className="flex justify-between gap-4">
                <span>{h.day}</span>
                <span>{h.hours}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>

      <div className="border-t border-cream-100/10 py-6">
        <Container className="flex flex-col items-center gap-2 text-xs text-stone-500 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
          <p>Crafted for the modern gentleman.</p>
        </Container>
      </div>
    </footer>
  );
}
