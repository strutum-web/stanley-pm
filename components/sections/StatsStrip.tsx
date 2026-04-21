const stats = [
  { n: "9+", label: "ani în property management" },
  { n: "52", label: "activități/an pe imobil" },
  { n: "23", label: "sisteme monitorizate" },
  { n: "100%", label: "transparență către proprietari" },
];

export function StatsStrip() {
  return (
    <section
      aria-label="Cifre"
      className="bg-white border-y border-navy-900/10"
    >
      <div className="container-x py-10 md:py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 lg:divide-x lg:divide-navy-900/10">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={i > 0 ? "lg:pl-10" : undefined}
            >
              <div className="font-display text-3xl md:text-4xl font-semibold text-navy-900 tabular-nums">
                {s.n}
              </div>
              <div className="mt-2 text-[0.82rem] md:text-sm leading-snug text-navy-500">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
