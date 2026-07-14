"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { clsx } from "clsx";
import Container from "@/components/ui/Container";
import { galleryCategories, galleryItems } from "@/lib/data";

export default function MasonryGallery() {
  const [active, setActive] = useState<(typeof galleryCategories)[number]>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = galleryItems
    .map((item, originalIndex) => ({ ...item, originalIndex }))
    .filter((item) => active === "All" || item.category === active);

  const close = useCallback(() => setLightboxIndex(null), []);

  const step = useCallback(
    (dir: 1 | -1) => {
      setLightboxIndex((current) => {
        if (current === null) return current;
        const pos = filtered.findIndex((f) => f.originalIndex === current);
        const next = (pos + dir + filtered.length) % filtered.length;
        return filtered[next].originalIndex;
      });
    },
    [filtered]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, close, step]);

  const activeImage =
    lightboxIndex !== null ? galleryItems[lightboxIndex].image : null;

  return (
    <section className="bg-charcoal-950 py-20 sm:py-24">
      <Container>
        <div
          role="tablist"
          aria-label="Filter gallery by category"
          className="flex flex-wrap justify-center gap-2"
        >
          {galleryCategories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={active === cat}
              onClick={() => setActive(cat)}
              className={clsx(
                "rounded-full border px-5 py-2.5 text-sm font-medium transition-colors",
                active === cat
                  ? "border-gold-400 bg-gold-500/10 text-gold-400"
                  : "border-cream-100/10 text-stone-300 hover:border-gold-400/50 hover:text-gold-400"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3 [column-fill:_balance]"
        >
          <AnimatePresence>
            {filtered.map(({ image, originalIndex }) => (
              <motion.button
                key={image.src}
                type="button"
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setLightboxIndex(originalIndex)}
                className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl"
                aria-label={`View larger image: ${image.alt}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-charcoal-950/0 opacity-0 transition-all duration-300 group-hover:bg-charcoal-950/50 group-hover:opacity-100">
                  <ZoomIn className="h-6 w-6 text-gold-400" aria-hidden />
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>

      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal-950/95 p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Image lightbox"
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close lightbox"
              className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-cream-100/20 text-cream-100 transition-colors hover:border-gold-400 hover:text-gold-400"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              aria-label="Previous image"
              className="absolute left-4 flex h-12 w-12 items-center justify-center rounded-full border border-cream-100/20 text-cream-100 transition-colors hover:border-gold-400 hover:text-gold-400 sm:left-8"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              aria-label="Next image"
              className="absolute right-4 flex h-12 w-12 items-center justify-center rounded-full border border-cream-100/20 text-cream-100 transition-colors hover:border-gold-400 hover:text-gold-400 sm:right-8"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.div
              key={activeImage.src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="relative max-h-[85vh] max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                width={activeImage.width}
                height={activeImage.height}
                sizes="90vw"
                className="max-h-[85vh] w-auto rounded-2xl object-contain"
                priority
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
