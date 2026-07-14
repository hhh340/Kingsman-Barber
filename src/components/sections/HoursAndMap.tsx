import { Clock, MapPin } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { HOURS, CONTACT } from "@/lib/constants";

export default function HoursAndMap() {
  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });

  return (
    <section className="bg-charcoal-900 py-24 sm:py-32">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="flex h-full flex-col rounded-2xl border border-cream-100/10 bg-charcoal-800 p-8 sm:p-10">
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-gold-400" aria-hidden />
              <h2 className="font-display text-2xl text-cream-100">Opening Hours</h2>
            </div>
            <ul className="mt-8 flex-1 space-y-3">
              {HOURS.map((h) => (
                <li
                  key={h.day}
                  className={`flex items-center justify-between border-b border-cream-100/5 pb-3 text-sm ${
                    h.day === today ? "text-gold-400" : "text-stone-300"
                  }`}
                >
                  <span className="font-medium">{h.day}</span>
                  <span>{h.hours}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-stone-500">
              Walk-ins welcome, subject to availability. We recommend booking ahead for weekends.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-cream-100/10 bg-charcoal-800">
            <div className="relative h-72 w-full sm:h-full sm:min-h-[320px]">
              <iframe
                title="Kingsman Barber Co. location map"
                src={CONTACT.mapsEmbedSrc}
                className="absolute inset-0 h-full w-full grayscale invert-[0.92] contrast-[1.1]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 p-6">
              <div className="flex items-start gap-2.5 text-sm text-stone-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" aria-hidden />
                <span>{CONTACT.address.full}</span>
              </div>
              <Button
                href={`https://maps.google.com/?q=${encodeURIComponent(CONTACT.mapsQuery)}`}
                variant="ghost"
                className="text-xs"
              >
                Get Directions →
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
