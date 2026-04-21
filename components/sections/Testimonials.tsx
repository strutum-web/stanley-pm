import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/data/testimonials";

export function Testimonials() {
  return (
    <Section id="testimoniale" tone="ivory">
      <SectionHeading
        eyebrow="Ce spun asociațiile"
        title="Oamenii care ne văd lucrând, zi de zi."
        description="Testimoniale de la președinți și membri ai comitetelor executive cu care lucrăm. Unele sunt anonimizate la cererea asociațiilor."
      />

      <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {testimonials.map((t, idx) => (
          <figure
            key={idx}
            className="card-premium p-7 flex flex-col h-full relative overflow-hidden"
          >
            <span
              aria-hidden
              className="absolute -top-2 left-6 font-display text-[6rem] leading-none text-gold-500/15 select-none"
            >
              “
            </span>
            <blockquote className="relative text-[0.98rem] leading-relaxed text-navy-800">
              {t.quote}
            </blockquote>
            <figcaption className="mt-6 pt-5 border-t border-navy-900/10">
              <div className="font-medium text-navy-900">{t.author}</div>
              <div className="mt-0.5 text-sm text-navy-500">{t.role}</div>
              <div className="mt-0.5 text-xs uppercase tracking-[0.15em] text-navy-400">
                {t.building}
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
