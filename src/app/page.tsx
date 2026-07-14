import Hero from "@/components/sections/Hero";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import MeetTheBarbers from "@/components/sections/MeetTheBarbers";
import GalleryPreview from "@/components/sections/GalleryPreview";
import PricingCards from "@/components/sections/PricingCards";
import ProductsPreview from "@/components/sections/ProductsPreview";
import Testimonials from "@/components/sections/Testimonials";
import InstagramFeed from "@/components/sections/InstagramFeed";
import HoursAndMap from "@/components/sections/HoursAndMap";
import ContactCta from "@/components/sections/ContactCta";

export default function Home() {
  return (
    <>
      <Hero />
      <WhyChooseUs />
      <MeetTheBarbers />
      <GalleryPreview />
      <PricingCards />
      <ProductsPreview />
      <Testimonials />
      <InstagramFeed />
      <HoursAndMap />
      <ContactCta />
    </>
  );
}
