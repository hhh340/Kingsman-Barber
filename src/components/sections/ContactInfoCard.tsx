import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/icons/BrandIcons";
import { CONTACT, HOURS } from "@/lib/constants";

export default function ContactInfoCard() {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-cream-100/10 bg-charcoal-900 p-8 sm:p-10">
      <h2 className="font-display text-2xl text-cream-100">Visit the Shop</h2>
      <ul className="mt-8 space-y-6 text-sm text-stone-300">
        <li className="flex gap-3">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" aria-hidden />
          <span>{CONTACT.address.line1}<br />{CONTACT.address.line2}</span>
        </li>
        <li className="flex gap-3">
          <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" aria-hidden />
          <a href={CONTACT.phoneHref} className="hover:text-cream-100">{CONTACT.phone}</a>
        </li>
        <li className="flex gap-3">
          <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" aria-hidden />
          <a href={`mailto:${CONTACT.email}`} className="hover:text-cream-100">{CONTACT.email}</a>
        </li>
        <li className="flex gap-3">
          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" aria-hidden />
          <span>{HOURS[0].day}–{HOURS[4].day}: {HOURS[0].hours}</span>
        </li>
      </ul>

      <div className="mt-8 flex gap-3 border-t border-cream-100/10 pt-8">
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
  );
}
