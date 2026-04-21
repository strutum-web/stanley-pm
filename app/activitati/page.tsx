import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { activityCategories } from "@/lib/data/activities";
import { IconArrow, IconCheck } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Activități de administrare",
  description:
    "Lista completă a activităților pe care Stanley PM le asumă pentru o asociație de proprietari: financiar, operațional, mentenanță tehnică, guvernanță și relația cu proprietarii.",
  alternates: { canonical: "/activitati" },
  openGraph: {
    title: "Activități de administrare · Stanley PM",
    description:
      "Financiar, operațional, mentenanță tehnică, guvernanță, relația cu proprietarii — fără ambiguități.",
    type: "article",
  },
};

export default function ActivitatiPage() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col">
        <Section tone="ivory" className="pt-32 md:pt-36">
          <div className="max-w-3xl">
            <span className="eyebrow">Activități</span>
            <h1 className="mt-4 font-display text-4xl md:text-5xl lg:text-[3.25rem] font-semibold leading-[1.08] tracking-[-0.02em] text-navy-900">
              Ce asumăm, în detaliu, când administrăm un imobil.
            </h1>
            <p className="mt-5 text-base md:text-lg leading-relaxed text-navy-500">
              Administrarea profesionistă a unui imobil nu se reduce la „liste
              de plată”. Mai jos găsiți lista reală a activităților pe care le
              rulăm — financiar, operațional, tehnic, juridic și relațional.
              Fără ambiguități și fără „ne ocupăm noi de restul”.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/piramida-activitatilor"
                className="btn btn-primary group"
              >
                Vezi piramida activităților
                <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a href="/#contact" className="btn btn-ghost-dark">
                Solicită ofertă
              </a>
            </div>
          </div>

          {/* Jump nav */}
          <nav
            aria-label="Categorii"
            className="mt-12 flex flex-wrap gap-2 pb-2"
          >
            {activityCategories.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="inline-flex items-center rounded-full border border-navy-900/10 bg-white px-4 py-2 text-[0.85rem] font-medium text-navy-700 hover:border-navy-900/25 hover:text-navy-900 transition-colors"
              >
                {c.title}
              </a>
            ))}
          </nav>
        </Section>

        {activityCategories.map((cat, idx) => (
          <Section
            key={cat.id}
            id={cat.id}
            tone={idx % 2 === 0 ? "white" : "ivory"}
          >
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <div className="lg:col-span-4">
                <div className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-gold-600">
                  0{idx + 1}
                </div>
                <h2 className="mt-3 font-display text-3xl md:text-[2.25rem] font-semibold leading-[1.1] text-navy-900">
                  {cat.title}
                </h2>
                <p className="mt-4 text-[0.98rem] leading-relaxed text-navy-500">
                  {cat.lead}
                </p>
              </div>

              <div className="lg:col-span-8">
                <div className="grid md:grid-cols-2 gap-4">
                  {cat.groups.map((g) => (
                    <div key={g.title} className="card-premium p-6">
                      <h3 className="font-display text-lg font-medium text-navy-900 leading-snug">
                        {g.title}
                      </h3>
                      <ul className="mt-4 space-y-2.5">
                        {g.items.map((it) => (
                          <li
                            key={it}
                            className="flex items-start gap-2.5 text-[0.92rem] leading-relaxed text-navy-700"
                          >
                            <IconCheck
                              className="mt-[3px] h-3.5 w-3.5 text-gold-600 shrink-0"
                              strokeWidth={2.25}
                            />
                            <span>{it}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Section>
        ))}

        <Section tone="navy">
          <div className="max-w-2xl">
            <span className="eyebrow !text-gold-400">Pasul următor</span>
            <h2 className="mt-4 font-display text-3xl md:text-4xl font-semibold leading-tight text-ivory-50">
              Vreți o evaluare a modului în care e administrată asociația astăzi?
            </h2>
            <p className="mt-4 text-[0.98rem] leading-relaxed text-ivory-200/75">
              Facem un audit scurt, fără obligații, și revenim cu o propunere
              scrisă — ce se poate îmbunătăți, ce e în regulă, ce devine
              prioritate.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/#contact" className="btn btn-gold group">
                Solicită un audit
                <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <Link
                href="/piramida-activitatilor"
                className="btn btn-outline"
              >
                Vezi piramida activităților
              </Link>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
      <FloatingActions />
      <CookieBanner />
    </>
  );
}
