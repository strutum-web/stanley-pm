import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { resources } from "@/lib/data/resources";
import { IconArrow, IconDoc } from "@/components/ui/Icon";

export function Resources() {
  return (
    <Section id="resurse" tone="white">
      <SectionHeading
        eyebrow="Resurse gratuite"
        title="Documente pe care le veți putea folosi imediat."
        description="Materialele sunt în ultima etapă de pregătire. Înscrie-te la newsletter pentru a fi anunțat când fiecare document devine disponibil — nu primești nimic altceva."
      />

      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {resources.map((r) => {
          const isAvailable = !!r.href && !r.comingSoon;
          const content = (
            <>
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-navy-900 text-gold-400">
                  <IconDoc className="h-5 w-5" />
                </span>
                <span className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-navy-400 text-right">
                  {r.type}
                </span>
              </div>
              <div className="flex-1">
                <div className="font-display text-[1.05rem] font-medium leading-snug text-navy-900">
                  {r.title}
                </div>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-navy-500">
                  {r.description}
                </p>
              </div>
              {isAvailable ? (
                <div className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-900 group-hover:text-gold-600 transition-colors">
                  Descarcă
                  <IconArrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              ) : (
                <div className="inline-flex items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-navy-900/5 px-2.5 py-1 text-[0.7rem] font-medium text-navy-600">
                    În curând
                  </span>
                </div>
              )}
            </>
          );

          if (isAvailable && r.href) {
            return (
              <a
                key={r.title}
                href={r.href}
                className="card-premium p-6 flex flex-col gap-4 group"
              >
                {content}
              </a>
            );
          }

          return (
            <div
              key={r.title}
              aria-disabled="true"
              className="card-premium p-6 flex flex-col gap-4 opacity-85 cursor-default select-none"
            >
              {content}
            </div>
          );
        })}
      </div>
    </Section>
  );
}
