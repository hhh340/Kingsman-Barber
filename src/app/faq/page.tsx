import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import FaqAccordion from "@/components/sections/FaqAccordion";
import ContactCta from "@/components/sections/ContactCta";
import { aboutImages } from "@/lib/images";
import { faqs } from "@/lib/data";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about booking, cancellations, gift cards, parking and more at Kingsman Barber Co.",
  alternates: { canonical: "/faq" },
  openGraph: {
    title: "FAQ — Kingsman Barber Co.",
    description: "Answers to common questions about booking, cancellations, gift cards, parking and more.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow="FAQ"
        title="Questions, answered"
        description="Everything you need to know before your first visit. Can't find what you're looking for? Reach out directly."
        image={aboutImages.history}
      />
      <FaqAccordion />
      <ContactCta />
    </>
  );
}
