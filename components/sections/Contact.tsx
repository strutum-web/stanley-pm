import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/forms/ContactForm";
import { company } from "@/lib/company";
import {
  IconMail,
  IconPhone,
  IconShield,
  IconBuilding,
} from "@/components/ui/Icon";

export function Contact() {
  return (
    <Section id="contact" tone="cream">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Contact"
            title="Să vorbim despre asociația dumneavoastră."
            description="Trimiteți-ne câteva detalii. Facem un audit scurt, apoi revenim cu o propunere scrisă — cu preț, cu livrabile și cu termene. Fără presiune comercială."
          />

          <div className="mt-10 space-y-5">
            <a
              href={company.phoneHref}
              className="flex items-center gap-4 rounded-xl border border-navy-900/10 bg-white p-4 hover:border-navy-900/20 transition-colors"
            >
              <span className="grid h-11 w-11 place-items-center rounded-lg bg-navy-900 text-gold-400">
                <IconPhone className="h-5 w-5" />
              </span>
              <div>
                <div className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-navy-400">
                  Telefon
                </div>
                <div className="mt-0.5 font-medium text-navy-900">
                  {company.phone}
                </div>
                <div className="text-xs text-navy-500">{company.hours}</div>
              </div>
            </a>

            <a
              href={company.emailHref}
              className="flex items-center gap-4 rounded-xl border border-navy-900/10 bg-white p-4 hover:border-navy-900/20 transition-colors"
            >
              <span className="grid h-11 w-11 place-items-center rounded-lg bg-navy-900 text-gold-400">
                <IconMail className="h-5 w-5" />
              </span>
              <div>
                <div className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-navy-400">
                  Email
                </div>
                <div className="mt-0.5 font-medium text-navy-900">
                  {company.email}
                </div>
                <div className="text-xs text-navy-500">
                  Răspundem în maxim 24h lucrătoare
                </div>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-xl border border-navy-900/10 bg-white p-4">
              <span className="grid h-11 w-11 place-items-center rounded-lg bg-navy-900 text-gold-400">
                <IconBuilding className="h-5 w-5" />
              </span>
              <div>
                <div className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-navy-400">
                  Arie de operare
                </div>
                <div className="mt-0.5 font-medium text-navy-900">
                  București și Ilfov
                </div>
                <div className="text-xs text-navy-500">
                  Toate sectoarele capitalei
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-xl border border-navy-900/10 bg-white/60 p-4">
            <IconShield className="mt-0.5 h-5 w-5 text-gold-600 shrink-0" />
            <p className="text-xs leading-relaxed text-navy-500">
              Informațiile trimise sunt tratate confidențial. Nu apelăm insistent
              și nu trimitem mesaje de marketing. Folosim datele strict pentru a
              răspunde cererii dumneavoastră.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="card-premium p-6 md:p-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </Section>
  );
}
