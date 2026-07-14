import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";

export default function ContactCta() {
  return (
    <section className="relative overflow-hidden bg-charcoal-950 py-24 sm:py-32">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 40%, color-mix(in oklab, var(--color-gold-600) 25%, transparent), transparent)",
        }}
        aria-hidden
      />
      <Container className="relative text-center">
        <Reveal>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">
            Ready When You Are
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="font-display mx-auto max-w-2xl text-4xl leading-[1.1] text-cream-100 sm:text-5xl">
            Your next great haircut is one booking away
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button href="/contact" variant="primary">
              Book Consultation
            </Button>
            <Button href="/pricing" variant="outline">
              See Pricing
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
