"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Check } from "lucide-react";
import type { Product } from "@/lib/data";

export default function ProductCard({ product }: { product: Product }) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="group">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-charcoal-800">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes="(min-width: 1024px) 25vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <button
          type="button"
          onClick={handleAdd}
          aria-label={added ? `${product.name} added to cart` : `Add ${product.name} to cart`}
          className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-b from-gold-400 to-gold-600 text-charcoal-950 shadow-[var(--shadow-gold)] transition-transform hover:scale-105 active:scale-95"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={added ? "check" : "plus"}
              initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.5, rotate: 45 }}
              transition={{ duration: 0.2 }}
            >
              {added ? <Check className="h-4 w-4" aria-hidden /> : <Plus className="h-4 w-4" aria-hidden />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>
      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold-500/80">
        {product.category}
      </p>
      <h2 className="font-display mt-1.5 text-lg text-cream-100">{product.name}</h2>
      <p className="mt-1.5 text-sm leading-relaxed text-stone-400">{product.description}</p>
      <p className="mt-3 text-base font-semibold text-gold-400">${product.price}</p>
    </div>
  );
}
