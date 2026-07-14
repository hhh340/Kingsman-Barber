import Container from "@/components/ui/Container";
import { services } from "@/lib/data";

export default function ServiceQuickNav() {
  return (
    <nav
      aria-label="Jump to service"
      className="sticky top-20 z-30 border-b border-cream-100/10 bg-charcoal-950/90 py-4 backdrop-blur"
    >
      <Container>
        <div className="flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {services.map((s) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              className="shrink-0 rounded-full border border-cream-100/10 px-4 py-2 text-xs font-medium text-stone-300 transition-colors hover:border-gold-400 hover:text-gold-400"
            >
              {s.name}
            </a>
          ))}
        </div>
      </Container>
    </nav>
  );
}
