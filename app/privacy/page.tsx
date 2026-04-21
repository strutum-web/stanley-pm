import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { Section } from "@/components/ui/Section";
import { company } from "@/lib/company";

export const metadata: Metadata = {
  title: "Politica de confidențialitate",
  description:
    "Cum colectează și folosește Stanley Property Management datele personale ale vizitatorilor și clienților, conform Regulamentului GDPR (UE) 2016/679.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

const sections = [
  { id: "operator", label: "1. Operatorul de date" },
  { id: "date-colectate", label: "2. Ce date colectăm" },
  { id: "scopuri", label: "3. Scopurile prelucrării" },
  { id: "temei", label: "4. Temeiul juridic" },
  { id: "durata", label: "5. Cât păstrăm datele" },
  { id: "destinatari", label: "6. Cui transmitem datele" },
  { id: "drepturi", label: "7. Drepturile tale" },
  { id: "cookies", label: "8. Cookies" },
  { id: "securitate", label: "9. Securitate" },
  { id: "modificari", label: "10. Modificări" },
  { id: "contact", label: "11. Contact" },
];

function LastUpdated() {
  return (
    <div className="text-xs text-navy-400">
      Ultima actualizare: 21 aprilie 2026
    </div>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col">
        <Section tone="ivory" className="pt-32 md:pt-36">
          <div className="max-w-3xl">
            <span className="eyebrow">Document legal</span>
            <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em] text-navy-900">
              Politica de confidențialitate
            </h1>
            <div className="mt-4">
              <LastUpdated />
            </div>
            <p className="mt-6 text-[0.98rem] leading-relaxed text-navy-500">
              Acest document descrie modul în care {company.legalName} („Stanley
              PM", „noi") colectează, folosește și protejează datele personale
              ale vizitatorilor acestui site și ale persoanelor care ne
              contactează, în conformitate cu{" "}
              <strong>Regulamentul (UE) 2016/679 (GDPR)</strong> și cu legea
              română aplicabilă.
            </p>
          </div>

          <div className="mt-12 grid lg:grid-cols-12 gap-10 lg:gap-16">
            <aside className="lg:col-span-4 lg:sticky lg:top-28 self-start">
              <div className="rounded-xl border border-navy-900/10 bg-white p-5">
                <div className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-navy-400">
                  Cuprins
                </div>
                <ul className="mt-4 space-y-2 text-sm">
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="text-navy-700 hover:text-navy-900 transition-colors"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            <article className="lg:col-span-8 prose-content space-y-10">
              <section id="operator">
                <h2 className="font-display text-2xl font-semibold text-navy-900">
                  1. Operatorul de date
                </h2>
                <p className="mt-3 text-navy-700 leading-relaxed">
                  Operatorul de date personale este:
                </p>
                <ul className="mt-3 space-y-1 text-navy-700">
                  <li>
                    <strong>{company.legalName}</strong>
                  </li>
                  <li>CUI: {company.legal.cui}</li>
                  <li>Reg. Com.: {company.legal.regCom}</li>
                  <li>
                    Sediu: {company.address.street}, {company.address.city},{" "}
                    {company.address.country}
                  </li>
                  <li>
                    Email:{" "}
                    <a
                      href={company.emailHref}
                      className="text-navy-900 underline underline-offset-2"
                    >
                      {company.email}
                    </a>
                  </li>
                  <li>
                    Telefon:{" "}
                    <a
                      href={company.phoneHref}
                      className="text-navy-900 underline underline-offset-2"
                    >
                      {company.phone}
                    </a>
                  </li>
                </ul>
                <p className="mt-4 text-navy-700 leading-relaxed">
                  Pentru orice întrebare legată de prelucrarea datelor
                  personale, ne puteți scrie la{" "}
                  <a
                    href={company.dpoEmailHref}
                    className="text-navy-900 underline underline-offset-2"
                  >
                    {company.dpoEmail}
                  </a>
                  .
                </p>
              </section>

              <section id="date-colectate">
                <h2 className="font-display text-2xl font-semibold text-navy-900">
                  2. Ce date colectăm
                </h2>
                <p className="mt-3 text-navy-700 leading-relaxed">
                  Colectăm doar datele strict necesare pentru a răspunde
                  solicitărilor tale și a derula relația contractuală:
                </p>
                <ul className="mt-3 list-disc pl-6 space-y-1.5 text-navy-700">
                  <li>
                    <strong>Date de identificare și contact:</strong> nume,
                    numele asociației, număr de telefon, adresă de email.
                  </li>
                  <li>
                    <strong>Detalii despre imobil:</strong> număr de
                    apartamente, sector/zonă, serviciu de interes, informații
                    tehnice relevante pentru ofertă.
                  </li>
                  <li>
                    <strong>Conținutul mesajului</strong> trimis prin formularul
                    de contact sau direct pe email/telefon.
                  </li>
                  <li>
                    <strong>Date tehnice limitate:</strong> adresa IP (pentru
                    protecție anti-spam), tipul de browser, pagini vizitate
                    (exclusiv pentru funcționarea site-ului).
                  </li>
                </ul>
                <p className="mt-3 text-navy-700 leading-relaxed">
                  Nu colectăm date din categorii speciale (origine, religie,
                  sănătate, convingeri politice etc.) și nu folosim profilare
                  automată cu efect juridic.
                </p>
              </section>

              <section id="scopuri">
                <h2 className="font-display text-2xl font-semibold text-navy-900">
                  3. Scopurile prelucrării
                </h2>
                <ul className="mt-3 list-disc pl-6 space-y-1.5 text-navy-700">
                  <li>
                    A răspunde solicitărilor primite prin formular, email sau
                    telefon.
                  </li>
                  <li>
                    A pregăti o ofertă scrisă pentru asociația de proprietari.
                  </li>
                  <li>
                    A derula relația contractuală cu asociațiile pentru care
                    prestăm servicii.
                  </li>
                  <li>
                    A respecta obligațiile legale (contabile, fiscale,
                    administrative).
                  </li>
                  <li>
                    A trimite, cu consimțământul tău explicit, actualizări
                    utile prin newsletter.
                  </li>
                </ul>
              </section>

              <section id="temei">
                <h2 className="font-display text-2xl font-semibold text-navy-900">
                  4. Temeiul juridic
                </h2>
                <ul className="mt-3 list-disc pl-6 space-y-1.5 text-navy-700">
                  <li>
                    <strong>Consimțământul</strong> (art. 6 alin. 1 lit. a GDPR)
                    — pentru newsletter și formulare opționale.
                  </li>
                  <li>
                    <strong>Măsuri precontractuale</strong> (art. 6 alin. 1 lit.
                    b) — pentru solicitări de ofertă și discuții anterioare
                    semnării unui contract.
                  </li>
                  <li>
                    <strong>Obligația legală</strong> (art. 6 alin. 1 lit. c) —
                    pentru documente contabile și raportări obligatorii.
                  </li>
                  <li>
                    <strong>Interesul legitim</strong> (art. 6 alin. 1 lit. f) —
                    pentru securitatea site-ului și prevenirea abuzurilor.
                  </li>
                </ul>
              </section>

              <section id="durata">
                <h2 className="font-display text-2xl font-semibold text-navy-900">
                  5. Cât păstrăm datele
                </h2>
                <ul className="mt-3 list-disc pl-6 space-y-1.5 text-navy-700">
                  <li>
                    <strong>Formular de contact fără contract ulterior:</strong>{" "}
                    maximum 12 luni de la ultima interacțiune.
                  </li>
                  <li>
                    <strong>Relația contractuală:</strong> pe durata
                    contractului plus perioada legală de păstrare a
                    documentelor financiar-contabile (10 ani).
                  </li>
                  <li>
                    <strong>Newsletter:</strong> până la dezabonare — care
                    poate fi făcută oricând, dintr-un click.
                  </li>
                  <li>
                    <strong>Logare tehnică (IP, browser):</strong> maximum 30
                    de zile.
                  </li>
                </ul>
              </section>

              <section id="destinatari">
                <h2 className="font-display text-2xl font-semibold text-navy-900">
                  6. Cui transmitem datele
                </h2>
                <p className="mt-3 text-navy-700 leading-relaxed">
                  Datele tale <strong>nu sunt vândute și nu sunt folosite
                  pentru marketing direcționat de terți</strong>. Putem
                  transmite date strict necesare către:
                </p>
                <ul className="mt-3 list-disc pl-6 space-y-1.5 text-navy-700">
                  <li>Furnizori de hosting și email (sub contract DPA).</li>
                  <li>
                    Contabilitate, consultanți juridici și fiscali, când este
                    absolut necesar pentru derularea relației contractuale.
                  </li>
                  <li>
                    Autorități publice, doar la cererea motivată și în condițiile
                    legii.
                  </li>
                </ul>
                <p className="mt-3 text-navy-700 leading-relaxed">
                  Nu transferăm date în afara Spațiului Economic European
                  decât dacă procesatorul respectă clauze contractuale standard
                  sau o decizie de adecvare a Comisiei Europene.
                </p>
              </section>

              <section id="drepturi">
                <h2 className="font-display text-2xl font-semibold text-navy-900">
                  7. Drepturile tale
                </h2>
                <p className="mt-3 text-navy-700 leading-relaxed">
                  Conform GDPR, ai următoarele drepturi:
                </p>
                <ul className="mt-3 list-disc pl-6 space-y-1.5 text-navy-700">
                  <li>Dreptul de acces la datele pe care le prelucrăm.</li>
                  <li>Dreptul la rectificare (corectarea datelor incorecte).</li>
                  <li>
                    Dreptul la ștergere („dreptul de a fi uitat"), în condițiile
                    legii.
                  </li>
                  <li>Dreptul la restricționarea prelucrării.</li>
                  <li>Dreptul la portabilitatea datelor.</li>
                  <li>
                    Dreptul de opoziție la prelucrare — în special pentru
                    marketing.
                  </li>
                  <li>
                    Dreptul de a-ți retrage consimțământul oricând, fără să
                    afecteze prelucrarea anterioară.
                  </li>
                  <li>
                    Dreptul de a depune plângere la{" "}
                    <a
                      href="https://www.dataprotection.ro"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-navy-900 underline underline-offset-2"
                    >
                      ANSPDCP
                    </a>{" "}
                    (Autoritatea Națională de Supraveghere a Prelucrării Datelor
                    cu Caracter Personal).
                  </li>
                </ul>
                <p className="mt-3 text-navy-700 leading-relaxed">
                  Pentru a-ți exercita oricare dintre aceste drepturi, trimite o
                  cerere la{" "}
                  <a
                    href={company.dpoEmailHref}
                    className="text-navy-900 underline underline-offset-2"
                  >
                    {company.dpoEmail}
                  </a>
                  . Răspundem în maximum 30 de zile calendaristice.
                </p>
              </section>

              <section id="cookies">
                <h2 className="font-display text-2xl font-semibold text-navy-900">
                  8. Cookies
                </h2>
                <p className="mt-3 text-navy-700 leading-relaxed">
                  Site-ul folosește două categorii de cookies:
                </p>
                <ul className="mt-3 list-disc pl-6 space-y-1.5 text-navy-700">
                  <li>
                    <strong>Strict necesare</strong> — pentru funcționarea
                    corectă a site-ului (ex: memorarea preferinței tale de
                    cookies). Nu pot fi dezactivate.
                  </li>
                  <li>
                    <strong>Opționale, de măsurare</strong> — doar cu
                    consimțământul tău explicit, pentru a înțelege cum este
                    folosit site-ul. Sunt anonimizate și nu te identifică
                    personal.
                  </li>
                </ul>
                <p className="mt-3 text-navy-700 leading-relaxed">
                  Îți poți modifica alegerea oricând ștergând cookie-urile din
                  browser sau contactându-ne direct.
                </p>
              </section>

              <section id="securitate">
                <h2 className="font-display text-2xl font-semibold text-navy-900">
                  9. Securitate
                </h2>
                <p className="mt-3 text-navy-700 leading-relaxed">
                  Folosim măsuri tehnice și organizatorice proporționale cu
                  riscul: conexiuni HTTPS, acces controlat la datele
                  operaționale, back-up-uri securizate, instruirea internă a
                  echipei. Niciun sistem online nu este infailibil — dacă
                  identificăm un incident de securitate care te afectează, te
                  notificăm conform GDPR.
                </p>
              </section>

              <section id="modificari">
                <h2 className="font-display text-2xl font-semibold text-navy-900">
                  10. Modificări ale politicii
                </h2>
                <p className="mt-3 text-navy-700 leading-relaxed">
                  Această politică poate fi actualizată. Versiunea curentă este
                  întotdeauna cea publicată la această adresă, cu data ultimei
                  modificări afișată în partea de sus a documentului.
                </p>
              </section>

              <section id="contact">
                <h2 className="font-display text-2xl font-semibold text-navy-900">
                  11. Contact
                </h2>
                <p className="mt-3 text-navy-700 leading-relaxed">
                  Pentru orice întrebare legată de datele personale:
                </p>
                <ul className="mt-3 space-y-1 text-navy-700">
                  <li>
                    Email responsabil protecția datelor:{" "}
                    <a
                      href={company.dpoEmailHref}
                      className="text-navy-900 underline underline-offset-2"
                    >
                      {company.dpoEmail}
                    </a>
                  </li>
                  <li>
                    Email general:{" "}
                    <a
                      href={company.emailHref}
                      className="text-navy-900 underline underline-offset-2"
                    >
                      {company.email}
                    </a>
                  </li>
                  <li>Telefon: {company.phone}</li>
                  <li>
                    Adresă: {company.address.street}, {company.address.city}
                  </li>
                </ul>
                <p className="mt-5 text-sm text-navy-500">
                  Vezi și{" "}
                  <Link
                    href="/termeni"
                    className="text-navy-900 underline underline-offset-2"
                  >
                    Termenii și condițiile
                  </Link>{" "}
                  de utilizare ale site-ului.
                </p>
              </section>
            </article>
          </div>
        </Section>
      </main>
      <Footer />
      <FloatingActions />
      <CookieBanner />
    </>
  );
}
