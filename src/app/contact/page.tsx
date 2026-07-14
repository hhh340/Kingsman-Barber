import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import ContactForm from "@/components/sections/ContactForm";
import ContactInfoCard from "@/components/sections/ContactInfoCard";
import HoursAndMap from "@/components/sections/HoursAndMap";
import Container from "@/components/ui/Container";
import { galleryImages } from "@/lib/images";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a consultation or reach the Kingsman Barber Co. team directly. Find our address, phone, hours and location map.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact — Kingsman Barber Co.",
    description: "Book a consultation or reach the Kingsman Barber Co. team directly.",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's get you in the chair"
        description="Book a consultation, ask a question, or just say hello — we respond within one business day."
        image={galleryImages[15]}
      />
      <section className="bg-charcoal-950 py-24 sm:py-32">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <ContactForm />
          <ContactInfoCard />
        </Container>
      </section>
      <HoursAndMap />
    </>
  );
}
