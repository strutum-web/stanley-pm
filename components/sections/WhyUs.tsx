import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { differentiators, type Differentiator } from "@/lib/data/why-us";
import {
  IconCalendar,
  IconChart,
  IconDoc,
  IconShield,
  IconSparkle,
  IconUsers,
} from "@/components/ui/Icon";

const iconMap: Record<Differentiator["icon"], (p: { className?: string }) => React.ReactElement> = {
  shield: IconShield,
  chart: IconChart,
  doc: IconDoc,
  calendar: IconCalendar,
  users: IconUsers,
  sparkle: IconSparkle,
};

export function WhyUs() {
  return (
    <Section id="de-ce" tone="navy" className="text-ivory-100">
      <div className="relative">
        <div
          aria-hidden
          className="absolute -top-10 right-0 h-40 w-40 rounded-full bg-gold-500/10 blur-3xl pointer-events-none"
        />
        <SectionHeading
          eyebrow="De ce Stanley PM"
          title="Mai mult control. Mai puține surprize."
          description="Asociațiile care lucrează cu noi nu primesc doar un administrator — primesc un mod disciplinat de a administra imobilul."
          invert
        />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-ivory-200/10 rounded-2xl overflow-hidden border border-ivory-200/10">
          {differentiators.map((d) => {
            const Icon = iconMap[d.icon];
            return (
              <div
                key={d.title}
                className="group bg-navy-900 p-7 transition-colors hover:bg-navy-800"
              >
                <span className="inline-grid h-11 w-11 place-items-center rounded-lg border border-gold-400/30 bg-gold-400/5 text-gold-400">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-xl font-medium text-ivory-50">
                  {d.title}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ivory-200/70">
                  {d.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
