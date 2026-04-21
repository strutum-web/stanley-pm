import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/lib/data/process";
import { IconCheck } from "@/components/ui/Icon";

export function Process() {
  return (
    <Section id="proces" tone="ivory">
      <SectionHeading
        eyebrow="Cum lucrăm · Preluare ordonată"
        title="Schimbarea administratorului nu înseamnă haos."
        description="Preluăm asociația în pași clari, fiecare cu obiective și livrabile concrete. Comitetul știe în orice moment unde se află procesul."
      />

      <div className="mt-14 relative">
        {/* vertical guide line (desktop) */}
        <div
          aria-hidden
          className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-navy-900/10"
        />

        <ol className="flex flex-col gap-12 lg:gap-16">
          {processSteps.map((step, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <li
                key={step.step}
                className="relative grid lg:grid-cols-2 gap-6 lg:gap-20 items-start"
              >
                {/* Node on the guide line */}
                <span
                  aria-hidden
                  className="hidden lg:flex absolute left-1/2 top-6 -translate-x-1/2 h-11 w-11 rounded-full bg-ivory-50 border border-navy-900/10 items-center justify-center"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-gold-500" />
                </span>

                <div
                  className={
                    "lg:pr-12 " + (isLeft ? "lg:order-1" : "lg:order-2 lg:pr-0 lg:pl-12")
                  }
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-4xl lg:text-5xl font-medium text-gold-500/90">
                      {step.step}
                    </span>
                    <span className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-navy-400">
                      {step.duration}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl lg:text-[1.65rem] font-medium text-navy-900 leading-tight">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[0.98rem] leading-relaxed text-navy-500 max-w-md">
                    {step.description}
                  </p>
                </div>

                <div className={isLeft ? "lg:order-2" : "lg:order-1"}>
                  <div className="card-premium p-6">
                    <div className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-navy-400">
                      Livrabile
                    </div>
                    <ul className="mt-4 space-y-3">
                      {step.deliverables.map((d) => (
                        <li
                          key={d}
                          className="flex items-start gap-3 text-[0.95rem] text-navy-800"
                        >
                          <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-navy-900/5 text-gold-600">
                            <IconCheck
                              className="h-3 w-3"
                              strokeWidth={2.5}
                            />
                          </span>
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
