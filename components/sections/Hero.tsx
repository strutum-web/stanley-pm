import { IconArrow, IconCheck } from "@/components/ui/Icon";
import { company } from "@/lib/company";

const keyPoints = [
  "Financiar, tehnic și operațional, sub același acoperiș",
  "Raportare lunară către comitet, clară și verificabilă",
  "Parteneri autorizați și urmărire a lucrărilor până la închidere",
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-hero-grid text-ivory-100">
      <div aria-hidden className="absolute inset-0 bg-hero-lines pointer-events-none" />

      {/* Decorative corner ornament */}
      <div
        aria-hidden
        className="absolute -top-40 right-[-10%] h-[30rem] w-[30rem] rounded-full bg-gold-500/10 blur-3xl"
      />

      <div className="container-x relative pt-20 pb-24 md:pt-28 md:pb-32 lg:pt-36 lg:pb-40">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-ivory-200/20 bg-white/5 px-3.5 py-1.5 text-[0.72rem] font-medium uppercase tracking-[0.2em] text-ivory-200/85 backdrop-blur">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold-400" />
            București · Est. {company.foundedYear}
          </span>

          <h1 className="mt-7 text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-semibold leading-[1.04] tracking-[-0.02em] text-ivory-50">
            Administrare imobiliară{" "}
            <span className="relative inline-block">
              <span className="relative z-10">disciplinată</span>
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-1 h-[10px] bg-gold-500/35 blur-[0.5px] rounded-sm"
              />
            </span>
            , pentru asociații care vor{" "}
            <span className="text-gold-400">control real</span>.
          </h1>

          <p className="mt-7 max-w-2xl text-base md:text-lg leading-relaxed text-ivory-200/80">
            Stanley Property Management preia asociații de proprietari din
            București și le aduce într-o zonă de ordine, transparență și
            previzibilitate. Nu promitem minuni — livrăm rigoare, documente în
            regulă și o relație profesională cu proprietarii.
          </p>

          <ul className="mt-8 flex flex-col gap-3">
            {keyPoints.map((p) => (
              <li
                key={p}
                className="flex items-start gap-3 text-[0.95rem] text-ivory-200/90"
              >
                <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-full border border-gold-400/40 text-gold-400">
                  <IconCheck className="h-3 w-3" strokeWidth={2.25} />
                </span>
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#contact" className="btn btn-gold group">
              Solicită ofertă
              <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="/activitati" className="btn btn-outline">
              Vezi activitățile
            </a>
          </div>
        </div>

      </div>

      {/* Bottom fade to ivory */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-b from-transparent to-ivory-50"
      />
    </section>
  );
}
