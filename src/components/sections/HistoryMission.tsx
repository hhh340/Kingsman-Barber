import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { aboutImages } from "@/lib/images";

export default function HistoryMission() {
  return (
    <section className="py-24 sm:py-32">
      <Container className="space-y-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src={aboutImages.history.src}
                alt={aboutImages.history.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">
              Our History
            </p>
            <h2 className="font-display text-3xl leading-[1.15] text-cream-100 sm:text-4xl">
              Founded on a single chair, one straight razor at a time
            </h2>
            <p className="mt-5 leading-relaxed text-stone-400">
              Kingsman Barber Co. opened its doors in 2011 on a quiet stretch of Hudson
              Street, founded by Marcus Cole after a decade training under master
              barbers in London&apos;s Savile Row tradition. What started as a single
              chair and a waiting list has grown into one of New York&apos;s most
              respected grooming houses — without ever losing the unhurried,
              old-world craft that built it.
            </p>
            <p className="mt-4 leading-relaxed text-stone-400">
              Today, four master barbers carry that same standard forward: every
              client treated like a regular, every cut treated like a craft.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="order-2 lg:order-1">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">
              Our Mission
            </p>
            <h2 className="font-display text-3xl leading-[1.15] text-cream-100 sm:text-4xl">
              Precision over shortcuts, every single time
            </h2>
            <p className="mt-5 leading-relaxed text-stone-400">
              We believe a great haircut is a small ritual — a moment to slow down
              in a fast world. Our mission is simple: never compromise on
              technique, never rush a client, and never let a chair sit with a
              barber who hasn&apos;t earned it.
            </p>
            <p className="mt-4 leading-relaxed text-stone-400">
              That philosophy shapes everything from the products we formulate to
              the hours we keep — grooming as a craft, not a commodity.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="order-1 lg:order-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src={aboutImages.craft.src}
                alt={aboutImages.craft.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
