import Image from "next/image";
import { Heart, MessageCircle } from "lucide-react";
import { InstagramIcon } from "@/components/icons/BrandIcons";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { CONTACT } from "@/lib/constants";
import { galleryImages } from "@/lib/images";

const feed = [galleryImages[0], galleryImages[2], galleryImages[4], galleryImages[9], galleryImages[10], galleryImages[1]];
const engagement = [214, 187, 302, 156, 241, 198];

export default function InstagramFeed() {
  return (
    <section className="bg-charcoal-950 py-24 sm:py-32">
      <Container>
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">
              Follow Along
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display group flex items-center gap-3 text-4xl text-cream-100 transition-colors hover:text-gold-400 sm:text-5xl"
            >
              <InstagramIcon className="h-8 w-8" />
              @kingsmanbarberco
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
          {feed.map((img, i) => (
            <Reveal key={img.src} delay={i * 0.05}>
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-square overflow-hidden rounded-xl"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 768px) 16vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-center justify-center gap-3 bg-charcoal-950/0 text-cream-100 opacity-0 transition-all duration-300 group-hover:bg-charcoal-950/60 group-hover:opacity-100">
                  <span className="flex items-center gap-1 text-xs font-semibold">
                    <Heart className="h-3.5 w-3.5 fill-current" aria-hidden /> {engagement[i]}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-semibold">
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden /> {Math.round(engagement[i] / 8)}
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
