import Image from "next/image";
import { Clock } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import type { Service } from "@/lib/data";

export default function ServiceRow({ service, index }: { service: Service; index: number }) {
  const reversed = index % 2 === 1;

  return (
    <section
      id={service.slug}
      className={`scroll-mt-24 py-20 sm:py-24 ${index % 2 === 0 ? "bg-charcoal-950" : "bg-charcoal-900"}`}
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className={reversed ? "lg:order-2" : ""}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src={service.image.src}
                alt={service.image.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1} className={reversed ? "lg:order-1" : ""}>
            <p className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">
              <Clock className="h-3.5 w-3.5" aria-hidden />
              {service.duration}
            </p>
            <h2 className="font-display text-3xl leading-[1.15] text-cream-100 sm:text-4xl">
              {service.name}
            </h2>
            <p className="mt-5 leading-relaxed text-stone-400">{service.longDescription}</p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <span className="font-display text-3xl text-gold-400">${service.price}</span>
              <Button href="/contact" variant="primary">
                Book This Service
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
