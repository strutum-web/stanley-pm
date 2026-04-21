import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconCheck } from "@/components/ui/Icon";

const pillars = [
  {
    title: "Standarde ridicate",
    description:
      "Proceduri scrise, nu improvizații. Fiecare operațiune — de la liste de plată la recepția unei lucrări — are un flux clar și un responsabil.",
  },
  {
    title: "Disciplină operațională",
    description:
      "Răspundem în termene ferme, documentăm fiecare intervenție și urmărim fiecare lucrare până când este efectiv închisă.",
  },
  {
    title: "Transparență",
    description:
      "Comitetul vede în permanență starea financiară și operațională. Proprietarii primesc informații reale, nu versiuni aranjate.",
  },
  {
    title: "Administrare integrată",
    description:
      "Financiar, tehnic și operațional sub același acoperiș. Nu vă plimbăm între doi administratori și un contabil extern.",
  },
  {
    title: "Parteneri autorizați",
    description:
      "Lucrăm doar cu furnizori verificați (ISU, ISCIR, electrice, ascensoare), cu contracte reale și facturi verificabile.",
  },
  {
    title: "Raportare periodică",
    description:
      "Raport lunar către comitet, ședințe trimestriale de status și documente disponibile oricând pentru proprietari.",
  },
];

export function About() {
  return (
    <Section id="despre" tone="ivory">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Despre Stanley PM"
            title="Un partener serios pentru asociații serioase."
            description="Suntem o firmă de administrare imobiliară construită pe rigoare, nu pe promisiuni. Lucrăm cu asociațiile din București care vor să treacă de la improvizație la un mod ordonat și predictibil de a-și gestiona imobilul."
          />

          <div className="mt-8 space-y-4 text-[0.98rem] leading-relaxed text-navy-500">
            <p>
              Nu suntem cea mai ieftină opțiune și nici nu încercăm să fim. Vă
              oferim ceva mai valoros: documente în regulă, bani explicați,
              lucrări duse la capăt și o comunicare pe care o puteți arăta
              oricărui proprietar din imobil.
            </p>
            <p>
              Lucrăm cu imobile din București și Ilfov, indiferent de mărime —
              atâta timp cât există dorința reală de a administra corect, nu
              „cum s-a făcut dintotdeauna”.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="grid sm:grid-cols-2 gap-4">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="card-premium p-6 flex flex-col gap-3"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-8 w-8 place-items-center rounded-md bg-navy-900/5 text-gold-600">
                    <IconCheck className="h-4 w-4" strokeWidth={2.25} />
                  </span>
                  <h3 className="font-display text-lg font-medium text-navy-900">
                    {p.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-navy-500">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
