import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services, type Service } from "@/lib/data/services";
import {
  IconBuilding,
  IconChart,
  IconCheck,
  IconDoc,
  IconUsers,
  IconWrench,
} from "@/components/ui/Icon";

const iconMap: Record<Service["icon"], (p: { className?: string }) => React.ReactElement> = {
  users: IconUsers,
  chart: IconChart,
  building: IconBuilding,
  doc: IconDoc,
  wrench: IconWrench,
};

export function Services() {
  return (
    <Section id="servicii" tone="white">
      <SectionHeading
        eyebrow="Servicii"
        title="Administrare completă, sub un singur acoperiș."
        description="Financiar, tehnic, operațional și documentar. Nu externalizăm pe capete, nu trimitem asociația între trei furnizori diferiți."
      />

      <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((s, idx) => {
          const Icon = iconMap[s.icon];
          const featured = idx === 0;
          return (
            <article
              key={s.slug}
              className={
                "card-premium p-7 flex flex-col h-full " +
                (featured ? "lg:col-span-2" : "")
              }
            >
              <div className="flex items-start justify-between gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy-900 text-gold-400">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-navy-400">
                  0{idx + 1}
                </span>
              </div>

              <h3 className="mt-6 font-display text-[1.4rem] font-medium leading-tight text-navy-900">
                {s.title}
              </h3>
              <p className="mt-2.5 text-[0.95rem] leading-relaxed text-navy-500">
                {s.summary}
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-navy-700">
                {s.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <IconCheck
                      className="mt-0.5 h-4 w-4 text-gold-600"
                      strokeWidth={2}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-5 border-t border-navy-900/10">
                <div className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-navy-400">
                  Beneficiu pentru asociație
                </div>
                <p className="mt-2 text-sm leading-relaxed text-navy-800">
                  {s.benefit}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
