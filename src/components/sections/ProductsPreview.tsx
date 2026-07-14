import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { products } from "@/lib/data";

const featured = products.slice(0, 4);

export default function ProductsPreview() {
  return (
    <section className="bg-charcoal-950 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Retail"
          title="Take the shop home"
          description="The same pomades, oils and clays your barber reaches for — formulated in-house."
        />

        <div className="mt-16 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {featured.map((product, i) => (
            <Reveal key={product.slug} delay={i * 0.08}>
              <Link href="/products" className="group block">
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-charcoal-800">
                  <Image
                    src={product.image.src}
                    alt={product.image.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <h3 className="font-display mt-4 text-base text-cream-100">{product.name}</h3>
                <p className="mt-1 text-sm text-gold-400">${product.price}</p>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button href="/products" variant="outline">
            Shop All Products
          </Button>
        </div>
      </Container>
    </section>
  );
}
