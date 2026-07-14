import Image from "next/image";
import Container from "@/components/ui/Container";
import type { Img } from "@/lib/images";

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  image: Img;
}) {
  return (
    <section className="relative flex h-[46vh] min-h-[360px] items-end overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/60 to-charcoal-950/40" />
      </div>
      <Container className="pb-16">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-gold-400">
          {eyebrow}
        </p>
        <h1 className="font-display max-w-2xl text-4xl leading-[1.1] text-cream-100 sm:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-xl text-balance text-base leading-relaxed text-stone-300 sm:text-lg">
            {description}
          </p>
        )}
      </Container>
    </section>
  );
}
