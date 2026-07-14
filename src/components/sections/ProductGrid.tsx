"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { clsx } from "clsx";
import Container from "@/components/ui/Container";
import ProductCard from "./ProductCard";
import { products } from "@/lib/data";

const categories = ["All", "Styling", "Beard Care", "Hair Care", "Gifts"] as const;

export default function ProductGrid() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");

  const filtered = products.filter((p) => active === "All" || p.category === active);

  return (
    <section className="bg-charcoal-950 py-20 sm:py-24">
      <Container>
        <div role="tablist" aria-label="Filter products by category" className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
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
          className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4"
        >
          <AnimatePresence>
            {filtered.map((product) => (
              <motion.div
                key={product.slug}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
}
