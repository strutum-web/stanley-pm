"use client";

import { useMemo, useState } from "react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconArrow, IconCheck } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

type System = {
  id: string;
  label: string;
  cost: number;
  hint?: string;
};

const systems: System[] = [
  { id: "lift", label: "Lift (ISCIR)", cost: 180 },
  { id: "hidrofor", label: "Hidrofor", cost: 200 },
  { id: "cctv", label: "CCTV + interfon", cost: 110 },
  { id: "electrogen", label: "Grup electrogen", cost: 190 },
  { id: "ala", label: "Adăpost ALA (L.481/2004)", cost: 220 },
  { id: "psi", label: "Pompă și hidranți PSI", cost: 170 },
  { id: "paratrasnet", label: "Paratrăsnet + PRAM", cost: 130 },
  { id: "degivrare", label: "Degivrare rampe", cost: 90 },
  { id: "structura", label: "Structură și hidroizolații", cost: 140 },
];

const BASE = 400; // bază administrare lunară
const PER_AP = 18;
const PER_STAIRCASE = 80;
const PER_FLOOR = 30;

function formatRon(n: number) {
  return new Intl.NumberFormat("ro-RO", { maximumFractionDigits: 0 }).format(n);
}

function Slider({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between">
        <span className="text-sm font-medium text-navy-700">{label}</span>
        <span className="font-display text-xl font-medium text-navy-900 tabular-nums">
          {value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-navy-800 h-2 cursor-pointer"
        style={{
          // subtle custom track via Tailwind won't hit pseudo elements, so keep native + accent
        }}
      />
      <div className="flex justify-between text-[0.7rem] text-navy-400">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}

function tierFor(total: number) {
  if (total < 900) {
    return {
      name: "Pachet Esențial",
      desc: "Nivel 1–3 piramidă: financiar + operațional de bază.",
      color: "navy",
    };
  }
  if (total < 2200) {
    return {
      name: "Pachet Complet",
      desc: "Nivel 1–4 piramidă: financiar + operațional + tehnic.",
      color: "gold",
    };
  }
  return {
    name: "Pachet Premium",
    desc: "Administrare integrată + audit anual + sprijin juridic dedicat.",
    color: "premium",
  };
}

export function PriceCalculator() {
  const [apartamente, setApartamente] = useState(40);
  const [scari, setScari] = useState(1);
  const [etaje, setEtaje] = useState(8);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const breakdown = useMemo(() => {
    const baza = BASE;
    const perAp = apartamente * PER_AP;
    const complx = scari * PER_STAIRCASE + etaje * PER_FLOOR;
    const sistCost = systems
      .filter((s) => selected.has(s.id))
      .reduce((sum, s) => sum + s.cost, 0);
    const total = baza + perAp + complx + sistCost;
    const perApOut = apartamente > 0 ? total / apartamente : 0;
    return {
      baza,
      perAp,
      complx,
      sistCost,
      total: Math.round(total),
      perApOut: Math.round(perApOut),
    };
  }, [apartamente, scari, etaje, selected]);

  const tier = tierFor(breakdown.total);

  const toggle = (id: string) => {
    setSelected((cur) => {
      const next = new Set(cur);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const sendToForm = () => {
    const selectedLabels = systems
      .filter((s) => selected.has(s.id))
      .map((s) => s.label)
      .join(", ");
    const mesaj = [
      `Am folosit calculatorul orientativ și am primit estimarea ${formatRon(breakdown.total)} RON/lună (aprox. ${formatRon(breakdown.perApOut)} RON/apartament).`,
      `Detalii imobil: ${apartamente} apartamente, ${scari} scări, ${etaje} etaje.`,
      selectedLabels ? `Sisteme tehnice: ${selectedLabels}.` : null,
      `Pachet orientativ: ${tier.name}.`,
    ]
      .filter(Boolean)
      .join("\n");

    const form = document.getElementById("contact") as HTMLElement | null;
    form?.scrollIntoView({ behavior: "smooth", block: "start" });

    // Prefill contact form (existing fields: apartamente, mesaj, serviciu)
    setTimeout(() => {
      const ap = document.querySelector<HTMLInputElement>(
        'input[name="apartamente"]',
      );
      const msg = document.querySelector<HTMLTextAreaElement>(
        'textarea[name="mesaj"]',
      );
      const serv = document.querySelector<HTMLSelectElement>(
        'select[name="serviciu"]',
      );
      if (ap) ap.value = String(apartamente);
      if (msg) msg.value = mesaj;
      if (serv) {
        const match = Array.from(serv.options).find((o) =>
          o.value.toLowerCase().includes("complet"),
        );
        if (match) serv.value = match.value;
      }
    }, 400);
  };

  return (
    <Section id="calculator" tone="cream">
      <SectionHeading
        eyebrow="Estimare orientativă"
        title="Calculator rapid de ofertă."
        description="Mișcă sliderele și bifează sistemele tehnice. Valoarea este orientativă — oferta finală o stabilim după o scurtă discuție și, ideal, o vizită în imobil."
      />

      <div className="mt-12 grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Inputs */}
        <div className="lg:col-span-7 card-premium p-6 md:p-8">
          <div className="grid md:grid-cols-3 gap-6">
            <Slider
              label="Apartamente"
              value={apartamente}
              min={10}
              max={180}
              onChange={setApartamente}
            />
            <Slider
              label="Scări"
              value={scari}
              min={1}
              max={6}
              onChange={setScari}
            />
            <Slider
              label="Etaje"
              value={etaje}
              min={2}
              max={20}
              onChange={setEtaje}
            />
          </div>

          <div className="mt-8 pt-8 border-t border-navy-900/10">
            <div className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-navy-400">
              Sisteme tehnice din imobil
            </div>
            <div className="mt-4 grid sm:grid-cols-2 gap-2">
              {systems.map((s) => {
                const checked = selected.has(s.id);
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => toggle(s.id)}
                    className={cn(
                      "group flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-colors",
                      checked
                        ? "border-navy-800 bg-navy-900 text-ivory-50"
                        : "border-navy-900/10 bg-white text-navy-800 hover:border-navy-900/25",
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={cn(
                          "grid h-5 w-5 place-items-center rounded-md border transition-colors",
                          checked
                            ? "border-gold-400 bg-gold-400 text-navy-900"
                            : "border-navy-900/20 bg-white text-transparent",
                        )}
                      >
                        <IconCheck className="h-3 w-3" strokeWidth={2.5} />
                      </span>
                      <span className="text-sm">{s.label}</span>
                    </span>
                    <span
                      className={cn(
                        "text-xs tabular-nums",
                        checked ? "text-gold-400" : "text-navy-400",
                      )}
                    >
                      +{s.cost}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Result */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="rounded-2xl bg-navy-900 text-ivory-100 p-6 md:p-8 shadow-[0_18px_40px_-16px_rgba(8,17,35,0.45)]">
            <div className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-gold-400">
              Estimare lunară
            </div>
            <div className="mt-1 text-xs text-ivory-200/60">
              Piață 2026 · București · orientativ, fără angajament
            </div>

            <div className="mt-6 flex items-baseline gap-2">
              <span className="font-display text-5xl md:text-6xl font-semibold tabular-nums text-ivory-50">
                {formatRon(breakdown.total)}
              </span>
              <span className="text-xl text-ivory-200/70">RON</span>
            </div>
            <div className="mt-1 text-sm text-ivory-200/70">
              ~ {formatRon(breakdown.perApOut)} RON / apartament
            </div>

            <div className="mt-6 rounded-xl border border-ivory-200/10 bg-white/5 p-4">
              <div className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-gold-400">
                Pachet recomandat
              </div>
              <div className="mt-1 font-display text-lg font-medium text-ivory-50">
                {tier.name}
              </div>
              <div className="mt-1 text-xs text-ivory-200/70 leading-relaxed">
                {tier.desc}
              </div>
            </div>

            <div className="mt-6 space-y-2 text-sm">
              <Row label="Bază administrare" value={breakdown.baza} />
              <Row label="Volum apartamente" value={breakdown.perAp} />
              <Row label="Sisteme selectate" value={breakdown.sistCost} />
              <Row label="Complexitate imobil" value={breakdown.complx} />
            </div>

            <button
              type="button"
              onClick={sendToForm}
              className="mt-7 btn btn-gold w-full justify-center group"
            >
              Trimite în formular
              <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <p className="mt-4 text-[0.7rem] leading-relaxed text-ivory-200/55">
              Calculatorul oferă un interval orientativ. Prețul final ia în
              calcul starea reală a imobilului, istoricul documentelor și
              intensitatea intervențiilor din primele luni.
            </p>
          </div>
        </aside>
      </div>
    </Section>
  );
}

function Row({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-ivory-200/10 pb-2">
      <span className="text-ivory-200/70">{label}</span>
      <span className="font-medium text-ivory-50 tabular-nums">
        {formatRon(value)} RON
      </span>
    </div>
  );
}
