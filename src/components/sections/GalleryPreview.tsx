import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { galleryImages } from "@/lib/images";

const preview = galleryImages.slice(0, 6);

const spans = [
  "sm:row-span-2",
  "",
  "",
  "",
  "sm:row-span-2",
  "",
];

export default function GalleryPreview() {
  return (
    <section className="bg-charcoal-950 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Our Work"
          title="The haircut gallery"
          description="A look inside the shop — real cuts, real clients, real craft."
        />

        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-rows-2 md:grid-cols-3">
          {preview.map((img, i) => (
            <Reveal key={img.src} delay={i * 0.06} className={spans[i]}>
              <div className={`group relative h-full min-h-[160px] overflow-hidden rounded-2xl ${spans[i]}`}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button href="/gallery" variant="outline">
            View Full Gallery
          </Button>
        </div>
      </Container>
    </section>
  );
}
