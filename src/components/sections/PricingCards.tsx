import { Check } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { pricingTiers } from "@/lib/data";
import { clsx } from "clsx";

export default function PricingCards({
  bare = false,
  showDescription = true,
}: {
  bare?: boolean;
  showDescription?: boolean;
}) {
  const content = (
    <>
      {!bare && (
        <SectionHeading
          eyebrow="Pricing"
          title="Packages built around your visit"
          description={
            showDescription
              ? "Every package includes a consultation and finishing style. À la carte pricing is available on our full Pricing page."
              : "Every package includes a consultation and finishing style — à la carte pricing for each individual service is listed below."
          }
        />
      )}

      <div className={clsx("grid grid-cols-1 gap-8 md:grid-cols-3", !bare && "mt-16")}>
        {pricingTiers.map((tier, i) => (
          <Reveal key={tier.name} delay={i * 0.1}>
            <div
              className={clsx(
                "relative flex h-full flex-col rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1.5",
                tier.featured
                  ? "border-gold-500/60 bg-charcoal-800 shadow-[var(--shadow-gold)]"
                  : "border-cream-100/10 bg-charcoal-900 hover:border-gold-500/30"
              )}
            >
              {tier.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-b from-gold-400 to-gold-600 px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-charcoal-950">
                  Most Popular
                </span>
              )}
              <h3 className="font-display text-2xl text-cream-100">{tier.name}</h3>
              <p className="mt-2 text-sm text-stone-400">{tier.description}</p>
              <p className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-4xl text-gold-400">${tier.price}</span>
                <span className="text-sm text-stone-500">/ visit</span>
              </p>
              <ul className="mt-8 flex-1 space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-cream-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" aria-hidden />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                href="/contact"
                variant={tier.featured ? "primary" : "outline"}
                className="mt-8 w-full"
              >
                Book Now
              </Button>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );

  if (bare) return content;

  return (
    <section className="bg-charcoal-900 py-24 sm:py-32">
      <Container>{content}</Container>
    </section>
  );
}
