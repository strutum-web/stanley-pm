import Script from "next/script";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs } from "@/lib/data/faqs";
import { faqJsonLd } from "@/lib/jsonld";
import { IconChevronDown } from "@/components/ui/Icon";

export function Faq() {
  const jsonLd = faqJsonLd(faqs);

  return (
    <Section id="faq" tone="white">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Întrebări frecvente"
            title="Ce vor să știe comitetele, înainte să ne contacteze."
            description="Răspundem direct la întrebările reale pe care le primim constant de la președinți și comitete de asociație."
          />
          <div className="mt-8">
            <a href="#contact" className="btn btn-ghost-dark text-sm">
              Ai altă întrebare? Scrie-ne.
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="divide-y divide-navy-900/10 border-y border-navy-900/10">
            {faqs.map((f) => (
              <details key={f.question} className="group py-5">
                <summary className="flex cursor-pointer items-start justify-between gap-6 text-left">
                  <span className="font-display text-lg md:text-[1.2rem] font-medium text-navy-900 leading-snug">
                    {f.question}
                  </span>
                  <span className="chev mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-navy-900/10 text-navy-700 transition-transform duration-200">
                    <IconChevronDown className="h-4 w-4" />
                  </span>
                </summary>
                <div className="mt-4 pr-10 text-[0.98rem] leading-relaxed text-navy-500">
                  {f.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>

      <Script
        id="faq-jsonld"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(jsonLd)}
      </Script>
    </Section>
  );
}
