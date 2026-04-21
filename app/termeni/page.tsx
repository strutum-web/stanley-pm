import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { Section } from "@/components/ui/Section";
import { company } from "@/lib/company";

export const metadata: Metadata = {
  title: "Termeni și condiții",
  description:
    "Termenii și condițiile de utilizare a site-ului stanleypm.ro și condițiile generale pentru serviciile oferite de Stanley Property Management.",
  alternates: { canonical: "/termeni" },
  robots: { index: true, follow: true },
};

const sections = [
  { id: "obiect", label: "1. Obiectul documentului" },
  { id: "operator", label: "2. Datele firmei" },
  { id: "utilizare", label: "3. Utilizarea site-ului" },
  { id: "continut", label: "4. Conținut și proprietate intelectuală" },
  { id: "oferta", label: "5. Oferte și contracte" },
  { id: "raspundere", label: "6. Limitarea răspunderii" },
  { id: "linkuri", label: "7. Link-uri către site-uri terțe" },
  { id: "modificari", label: "8. Modificări" },
  { id: "anpc", label: "9. Soluționarea litigiilor · ANPC" },
  { id: "lege", label: "10. Legea aplicabilă" },
  { id: "contact", label: "11. Contact" },
];

export default function TermeniPage() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col">
        <Section tone="ivory" className="pt-32 md:pt-36">
          <div className="max-w-3xl">
            <span className="eyebrow">Document legal</span>
            <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em] text-navy-900">
              Termeni și condiții
            </h1>
            <div className="mt-4 text-xs text-navy-400">
              Ultima actualizare: 21 aprilie 2026
            </div>
            <p className="mt-6 text-[0.98rem] leading-relaxed text-navy-500">
              Prin accesarea și utilizarea site-ului {company.url}, accepți
              termenii de mai jos. Dacă nu ești de acord cu oricare dintre
              aceste prevederi, te rugăm să nu folosești site-ul.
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

            <article className="lg:col-span-8 space-y-10">
              <section id="obiect">
                <h2 className="font-display text-2xl font-semibold text-navy-900">
                  1. Obiectul documentului
                </h2>
                <p className="mt-3 text-navy-700 leading-relaxed">
                  Prezentul document stabilește termenii și condițiile generale
                  de utilizare a site-ului {company.url} (denumit în continuare
                  „Site") și condițiile în care {company.legalName} pune la
                  dispoziție informațiile și serviciile prezentate.
                </p>
                <p className="mt-3 text-navy-700 leading-relaxed">
                  Site-ul are caracter informativ și de prezentare. Pentru
                  serviciile efective de administrare imobiliară se încheie
                  contracte separate între Stanley PM și asociațiile de
                  proprietari.
                </p>
              </section>

              <section id="operator">
                <h2 className="font-display text-2xl font-semibold text-navy-900">
                  2. Datele firmei
                </h2>
                <ul className="mt-3 space-y-1 text-navy-700">
                  <li>
                    <strong>Denumire:</strong> {company.legalName}
                  </li>
                  <li>
                    <strong>CUI:</strong> {company.legal.cui}
                  </li>
                  <li>
                    <strong>Reg. Com.:</strong> {company.legal.regCom}
                  </li>
                  <li>
                    <strong>Sediu:</strong> {company.address.street},{" "}
                    {company.address.city}, {company.address.country}
                  </li>
                  <li>
                    <strong>Email:</strong>{" "}
                    <a
                      href={company.emailHref}
                      className="text-navy-900 underline underline-offset-2"
                    >
                      {company.email}
                    </a>
                  </li>
                  <li>
                    <strong>Telefon:</strong>{" "}
                    <a
                      href={company.phoneHref}
                      className="text-navy-900 underline underline-offset-2"
                    >
                      {company.phone}
                    </a>
                  </li>
                </ul>
              </section>

              <section id="utilizare">
                <h2 className="font-display text-2xl font-semibold text-navy-900">
                  3. Utilizarea site-ului
                </h2>
                <p className="mt-3 text-navy-700 leading-relaxed">
                  Utilizatorul se angajează să folosească site-ul cu bună
                  credință, fără să:
                </p>
                <ul className="mt-3 list-disc pl-6 space-y-1.5 text-navy-700">
                  <li>
                    încerce să compromită securitatea site-ului sau a
                    utilizatorilor acestuia;
                  </li>
                  <li>
                    folosească automatizări (boți, scrapers) care pot afecta
                    performanța sau disponibilitatea serviciului;
                  </li>
                  <li>
                    transmită prin formularele de contact conținut ilegal,
                    ofensator, defăimător sau cu caracter spam;
                  </li>
                  <li>
                    folosească site-ul pentru acțiuni contrare legii sau bunelor
                    moravuri.
                  </li>
                </ul>
                <p className="mt-3 text-navy-700 leading-relaxed">
                  Stanley PM își rezervă dreptul de a limita sau bloca accesul
                  la site pentru utilizatorii care încalcă aceste prevederi.
                </p>
              </section>

              <section id="continut">
                <h2 className="font-display text-2xl font-semibold text-navy-900">
                  4. Conținut și proprietate intelectuală
                </h2>
                <p className="mt-3 text-navy-700 leading-relaxed">
                  Tot conținutul site-ului — texte, imagini, grafice, logo,
                  piramida activităților, materialele descărcabile —
                  aparține {company.legalName} sau este folosit în baza unor
                  drepturi legale și este protejat conform legislației privind
                  drepturile de autor.
                </p>
                <p className="mt-3 text-navy-700 leading-relaxed">
                  Utilizarea conținutului în scopuri comerciale, copierea sau
                  redistribuirea fără acord scris prealabil este interzisă.
                  Pentru orice cerere de utilizare, ne poți contacta la{" "}
                  <a
                    href={company.emailHref}
                    className="text-navy-900 underline underline-offset-2"
                  >
                    {company.email}
                  </a>
                  .
                </p>
              </section>

              <section id="oferta">
                <h2 className="font-display text-2xl font-semibold text-navy-900">
                  5. Oferte și contracte
                </h2>
                <p className="mt-3 text-navy-700 leading-relaxed">
                  Calculatorul de preț și informațiile despre tarife sunt{" "}
                  <strong>orientative</strong>. Oferta finală se stabilește
                  printr-o propunere scrisă, emisă după auditul asociației și
                  clarificarea complexității reale a imobilului.
                </p>
                <p className="mt-3 text-navy-700 leading-relaxed">
                  Prestarea efectivă a serviciilor se face exclusiv pe bază de
                  contract scris, semnat de ambele părți. Condițiile specifice
                  ale fiecărui contract prevalează față de prezentele condiții
                  generale.
                </p>
              </section>

              <section id="raspundere">
                <h2 className="font-display text-2xl font-semibold text-navy-900">
                  6. Limitarea răspunderii
                </h2>
                <p className="mt-3 text-navy-700 leading-relaxed">
                  Facem eforturi rezonabile pentru ca informațiile publicate să
                  fie corecte și actualizate, însă acestea sunt prezentate „ca
                  atare", fără garanții de natură comercială. Stanley PM nu
                  răspunde pentru:
                </p>
                <ul className="mt-3 list-disc pl-6 space-y-1.5 text-navy-700">
                  <li>
                    pierderi rezultate din interpretarea informațiilor publicate
                    fără consultarea unui specialist;
                  </li>
                  <li>
                    întreruperi temporare ale site-ului cauzate de mentenanță,
                    atacuri externe sau erori neintenționate;
                  </li>
                  <li>
                    conținutul site-urilor terțe la care se face referire prin
                    link.
                  </li>
                </ul>
              </section>

              <section id="linkuri">
                <h2 className="font-display text-2xl font-semibold text-navy-900">
                  7. Link-uri către site-uri terțe
                </h2>
                <p className="mt-3 text-navy-700 leading-relaxed">
                  Site-ul poate conține link-uri către site-uri operate de
                  terți (autorități, parteneri, platforme tehnice). Accesarea
                  acestora se face pe propria răspundere. Nu controlăm și nu
                  ne asumăm responsabilitatea pentru conținutul sau politicile
                  lor de confidențialitate.
                </p>
              </section>

              <section id="modificari">
                <h2 className="font-display text-2xl font-semibold text-navy-900">
                  8. Modificări
                </h2>
                <p className="mt-3 text-navy-700 leading-relaxed">
                  Ne rezervăm dreptul de a modifica oricând conținutul
                  site-ului și prezenții termeni. Versiunea curentă este cea
                  publicată la adresa {company.url}/termeni și intră în vigoare
                  la data afișată la începutul documentului.
                </p>
              </section>

              <section id="anpc">
                <h2 className="font-display text-2xl font-semibold text-navy-900">
                  9. Soluționarea litigiilor · ANPC
                </h2>
                <p className="mt-3 text-navy-700 leading-relaxed">
                  Eventualele reclamații sau sesizări pot fi adresate direct la{" "}
                  <a
                    href={company.emailHref}
                    className="text-navy-900 underline underline-offset-2"
                  >
                    {company.email}
                  </a>
                  . Răspundem în maximum 30 de zile calendaristice.
                </p>
                <p className="mt-3 text-navy-700 leading-relaxed">
                  În cazul în care reclamația nu este soluționată pe cale
                  amiabilă, poți apela la:
                </p>
                <ul className="mt-3 list-disc pl-6 space-y-1.5 text-navy-700">
                  <li>
                    <a
                      href={company.anpc.main}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-navy-900 underline underline-offset-2"
                    >
                      ANPC — Autoritatea Națională pentru Protecția
                      Consumatorilor
                    </a>
                  </li>
                  <li>
                    <a
                      href={company.anpc.sol}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-navy-900 underline underline-offset-2"
                    >
                      SAL — Soluționarea alternativă a litigiilor
                    </a>
                  </li>
                  <li>
                    <a
                      href={company.anpc.odr}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-navy-900 underline underline-offset-2"
                    >
                      Platforma SOL / ODR a Comisiei Europene
                    </a>
                  </li>
                </ul>
              </section>

              <section id="lege">
                <h2 className="font-display text-2xl font-semibold text-navy-900">
                  10. Legea aplicabilă
                </h2>
                <p className="mt-3 text-navy-700 leading-relaxed">
                  Prezenții termeni sunt guvernați de legea română. Orice
                  litigiu care nu poate fi soluționat pe cale amiabilă va fi
                  supus instanțelor judecătorești competente din București.
                </p>
              </section>

              <section id="contact">
                <h2 className="font-display text-2xl font-semibold text-navy-900">
                  11. Contact
                </h2>
                <p className="mt-3 text-navy-700 leading-relaxed">
                  Pentru întrebări legate de acest document:
                </p>
                <ul className="mt-3 space-y-1 text-navy-700">
                  <li>Email: {company.email}</li>
                  <li>Telefon: {company.phone}</li>
                  <li>
                    Adresă: {company.address.street}, {company.address.city}
                  </li>
                </ul>
                <p className="mt-5 text-sm text-navy-500">
                  Vezi și{" "}
                  <Link
                    href="/privacy"
                    className="text-navy-900 underline underline-offset-2"
                  >
                    Politica de confidențialitate
                  </Link>
                  .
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
