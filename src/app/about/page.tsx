import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import HistoryMission from "@/components/sections/HistoryMission";
import MeetTheBarbers from "@/components/sections/MeetTheBarbers";
import Careers from "@/components/sections/Careers";
import ContactCta from "@/components/sections/ContactCta";
import { aboutImages } from "@/lib/images";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Founded in 2011, Kingsman Barber Co. brings Savile Row barbering tradition to New York. Learn our history, mission, meet our team and explore careers.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Kingsman Barber Co.",
    description:
      "Founded in 2011, Kingsman Barber Co. brings Savile Row barbering tradition to New York.",
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Old-world craft, modern standard"
        description="Fifteen years of precision cuts, honest grooming and a shop that feels like it belongs to you."
        image={aboutImages.history}
      />
      <HistoryMission />
      <MeetTheBarbers />
      <Careers />
      <ContactCta />
    </>
  );
}
