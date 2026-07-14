import { Award, Sparkles, Flame, CalendarClock } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const reasons = [
  {
    icon: Award,
    title: "Master Craftsmen",
    description: "Every barber is trained for years before touching a client — precision is non-negotiable.",
  },
  {
    icon: Sparkles,
    title: "Premium Products",
    description: "We use and sell our own line of grooming products, formulated for real results.",
  },
  {
    icon: Flame,
    title: "Old-World Ritual",
    description: "Hot towels, straight razors, and a slower pace — grooming as it was meant to be.",
  },
  {
    icon: CalendarClock,
    title: "Effortless Booking",
    description: "Reserve your seat in seconds online, or walk in — we'll always find you a chair.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-charcoal-950 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Why Kingsman"
          title="Craft you can feel in the chair"
          description="Four reasons our clients trade their Saturday morning for our barber chairs, year after year."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, i) => (
            <Reveal key={reason.title} delay={i * 0.1}>
              <div className="group h-full rounded-2xl border border-cream-100/10 bg-charcoal-900 p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-500/40 hover:shadow-[var(--shadow-gold)]">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-500/10 text-gold-400 transition-colors group-hover:bg-gold-500/15">
                  <reason.icon className="h-6 w-6" strokeWidth={1.5} aria-hidden />
                </div>
                <h3 className="font-display mt-6 text-xl text-cream-100">{reason.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-400">{reason.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
