import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import ProductGrid from "@/components/sections/ProductGrid";
import ContactCta from "@/components/sections/ContactCta";
import { productImages } from "@/lib/images";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Shop Kingsman Barber Co. grooming products — pomades, wax, clay, sea salt spray, beard oil, shampoo, conditioner and gift cards.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Products — Kingsman Barber Co.",
    description: "Pomades, wax, clay, sea salt spray, beard oil, shampoo, conditioner and gift cards.",
  },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Take the shop home"
        description="The same in-house formulas your barber reaches for — built for real results, not just good packaging."
        image={productImages["pomade"]}
      />
      <ProductGrid />
      <ContactCta />
    </>
  );
}
