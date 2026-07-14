import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { team } from "@/lib/data";

export default function MeetTheBarbers() {
  return (
    <section className="bg-charcoal-900 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Our Team"
          title="Meet the barbers"
          description="Four craftsmen, one standard — every chair at Kingsman is staffed by someone who has earned their shears."
        />

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, i) => (
            <Reveal key={member.name} delay={i * 0.1}>
              <div className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-charcoal-800">
                  <Image
                    src={member.image.src}
                    alt={member.image.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 translate-y-3 p-5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="text-xs leading-relaxed text-cream-200">{member.bio}</p>
                  </div>
                </div>
                <h3 className="font-display mt-5 text-lg text-cream-100">{member.name}</h3>
                <p className="text-sm text-gold-400">{member.role}</p>
                <p className="mt-1 text-xs text-stone-500">{member.experience} experience</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
