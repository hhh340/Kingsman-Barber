import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import PricingCards from "@/components/sections/PricingCards";
import PriceList from "@/components/sections/PriceList";
import ContactCta from "@/components/sections/ContactCta";
import { servicesImages } from "@/lib/images";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Kingsman Barber Co. pricing — Essential, Signature and Kingsman packages, plus full à la carte pricing for every service.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "Pricing — Kingsman Barber Co.",
    description: "Essential, Signature and Kingsman packages, plus full à la carte service pricing.",
  },
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Honest pricing, no surprises"
        description="Choose a package for the full experience, or book any service individually."
        image={servicesImages["hair-styling"]}
      />
      <PricingCards showDescription={false} />
      <PriceList />
      <ContactCta />
    </>
  );
}
