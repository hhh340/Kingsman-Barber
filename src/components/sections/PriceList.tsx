import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { services } from "@/lib/data";

export default function PriceList() {
  return (
    <section className="bg-charcoal-950 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="À La Carte"
          title="Full service pricing"
          description="Prefer to book by the service? Every item below can be booked individually or combined with any package."
        />

        <Reveal delay={0.1}>
          <div className="mx-auto mt-16 max-w-3xl divide-y divide-cream-100/10 rounded-2xl border border-cream-100/10 bg-charcoal-900">
            {services.map((service) => (
              <div
                key={service.slug}
                id={`price-${service.slug}`}
                className="flex flex-wrap items-center justify-between gap-4 px-6 py-5 sm:px-8"
              >
                <div>
                  <h3 className="font-display text-lg text-cream-100">{service.name}</h3>
                  <p className="mt-1 text-sm text-stone-500">{service.duration}</p>
                </div>
                <span className="font-display text-xl text-gold-400">${service.price}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
