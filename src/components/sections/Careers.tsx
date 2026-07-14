import { Briefcase, GraduationCap, HeartHandshake } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";

const perks = [
  {
    icon: GraduationCap,
    title: "Ongoing Training",
    description: "Quarterly workshops with visiting master barbers and product specialists.",
  },
  {
    icon: HeartHandshake,
    title: "Real Commission",
    description: "Competitive commission plus retail incentives — no chair rental fees.",
  },
  {
    icon: Briefcase,
    title: "A Real Career",
    description: "A path from apprentice to master barber, with clear milestones along the way.",
  },
];

export default function Careers() {
  return (
    <section className="bg-charcoal-900 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Careers"
          title="Join the chair"
          description="We're always looking for barbers who treat their craft like a lifelong pursuit. If that's you, we'd like to meet you."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {perks.map((perk, i) => (
            <Reveal key={perk.title} delay={i * 0.1}>
              <div className="h-full rounded-2xl border border-cream-100/10 bg-charcoal-800 p-8 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gold-500/10 text-gold-400">
                  <perk.icon className="h-6 w-6" strokeWidth={1.5} aria-hidden />
                </div>
                <h3 className="font-display mt-6 text-lg text-cream-100">{perk.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-400">{perk.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <div className="mt-12 flex justify-center">
            <Button href="/contact" variant="outline">
              Inquire About Openings
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
