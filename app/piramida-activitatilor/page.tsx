import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Pyramid } from "@/components/sections/Pyramid";
import { IconArrow } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Piramida activităților de administrare",
  description:
    "Harta vizuală a activităților unui administrator de asociație — ce văd proprietarii, ce vede comitetul și ce rămâne invizibil, dar critic, în spate.",
  alternates: { canonical: "/piramida-activitatilor" },
  openGraph: {
    title: "Piramida activităților de administrare · Stanley PM",
    description:
      "Ce văd proprietarii, ce vede comitetul, ce face administratorul. O hartă onestă a activităților.",
    type: "article",
  },
};

export default function PiramidaPage() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col">
        <Section tone="ivory" className="pt-32 md:pt-36">
          <div className="max-w-3xl">
            <span className="eyebrow">Transparență</span>
            <h1 className="mt-4 font-display text-4xl md:text-5xl lg:text-[3.25rem] font-semibold leading-[1.08] tracking-[-0.02em] text-navy-900">
              Piramida activităților de administrare
            </h1>
            <p className="mt-5 text-base md:text-lg leading-relaxed text-navy-500">
              Majoritatea oamenilor cred că administrarea unui imobil înseamnă
              „lista de plată și casieria”. În realitate, munca vizibilă
              proprietarilor este doar vârful aisbergului. Cele mai multe ore,
              decizii și responsabilități se consumă sub linia vizibilității —
              în contabilitate, operațional și, mai ales, în mentenanța tehnică.
            </p>
            <p className="mt-4 text-[0.98rem] leading-relaxed text-navy-500">
              Piramida de mai jos arată onest cum se împart activitățile unui
              administrator profesionist. Apasă pe fiecare nivel pentru
              detalii.
            </p>
          </div>

          <div className="mt-14">
            <Pyramid />
          </div>
        </Section>

        <Section tone="white">
          <div className="max-w-3xl">
            <SectionHeading
              eyebrow="De ce contează această hartă"
              title="Ce vezi tu ca proprietar vs. ce facem noi în spate."
              description="Când primești o listă de plată clară sau un raport lunar, în spate s-au rulat deja zeci de verificări, contracte, plăți și inspecții. Un administrator care nu are această disciplină va avea, inevitabil, surprize — financiare, tehnice sau legale."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/#servicii" className="btn btn-primary group">
                Vezi serviciile noastre
                <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a href="/#contact" className="btn btn-ghost-dark">
                Discută cu noi
              </a>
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
