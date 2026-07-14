import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import MasonryGallery from "@/components/sections/MasonryGallery";
import ContactCta from "@/components/sections/ContactCta";
import { galleryImages } from "@/lib/images";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse the Kingsman Barber Co. gallery — real fades, beard work, classic cuts and straight razor shaves from inside the shop.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Gallery — Kingsman Barber Co.",
    description: "Real fades, beard work, classic cuts and straight razor shaves from inside the shop.",
  },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Every cut tells a story"
        description="A living record of the work that happens in our chairs — filter by style or browse it all."
        image={galleryImages[3]}
      />
      <MasonryGallery />
      <ContactCta />
    </>
  );
}
