import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import ServiceQuickNav from "@/components/sections/ServiceQuickNav";
import ServiceRow from "@/components/sections/ServiceRow";
import ContactCta from "@/components/sections/ContactCta";
import { services } from "@/lib/data";
import { servicesImages } from "@/lib/images";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Kingsman Barber Co. services — signature haircuts, skin fades, beard sculpting, hot towel shaves, kids and senior cuts, styling and our luxury grooming package.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services — Kingsman Barber Co.",
    description:
      "Signature haircuts, skin fades, beard sculpting, hot towel shaves and our full luxury grooming package.",
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="A cut for every gentleman"
        description="Nine services, one uncompromising standard. Every visit starts with a consultation and ends with a finishing style."
        image={servicesImages["luxury-grooming"]}
      />
      <ServiceQuickNav />
      {services.map((service, i) => (
        <ServiceRow key={service.slug} service={service} index={i} />
      ))}
      <ContactCta />
    </>
  );
}
