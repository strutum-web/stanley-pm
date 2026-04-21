"use client";

import { useActionState } from "react";
import { submitContact, type ContactState } from "@/app/actions/contact";
import { IconArrow, IconCheck } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

const initialState: ContactState = { status: "idle" };

const services = [
  "Administrare completă",
  "Administrare financiară",
  "Administrare operațională",
  "Mentenanță tehnică",
  "Audit / consultanță punctuală",
];

const sectors = [
  "Sector 1",
  "Sector 2",
  "Sector 3",
  "Sector 4",
  "Sector 5",
  "Sector 6",
  "Ilfov",
];

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  defaultValue,
  autoComplete,
  as = "input",
  options,
  rows,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  defaultValue?: string;
  autoComplete?: string;
  as?: "input" | "textarea" | "select";
  options?: string[];
  rows?: number;
}) {
  const baseClass =
    "w-full rounded-lg border border-navy-900/12 bg-white px-4 py-3 text-[0.95rem] text-navy-900 placeholder:text-navy-400 focus:border-navy-600 focus:ring-2 focus:ring-navy-900/10 outline-none transition-colors";

  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[0.8rem] font-medium text-navy-700">
        {label} {required && <span className="text-gold-600">*</span>}
      </span>
      {as === "textarea" ? (
        <textarea
          name={name}
          required={required}
          rows={rows ?? 4}
          placeholder={placeholder}
          defaultValue={defaultValue}
          className={cn(baseClass, "resize-y min-h-[120px]")}
        />
      ) : as === "select" ? (
        <select
          name={name}
          required={required}
          defaultValue={defaultValue ?? ""}
          className={baseClass}
        >
          <option value="" disabled>
            {placeholder ?? "Alege..."}
          </option>
          {options?.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input
          name={name}
          type={type}
          required={required}
          placeholder={placeholder}
          defaultValue={defaultValue}
          autoComplete={autoComplete}
          className={baseClass}
        />
      )}
    </label>
  );
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitContact,
    initialState,
  );

  if (state.status === "success") {
    return (
      <div className="rounded-2xl border border-gold-400/40 bg-gold-400/5 p-8 md:p-10">
        <div className="grid h-12 w-12 place-items-center rounded-full bg-gold-500 text-navy-900">
          <IconCheck className="h-5 w-5" strokeWidth={2.5} />
        </div>
        <h3 className="mt-5 font-display text-2xl font-medium text-navy-900">
          Mulțumim pentru mesaj.
        </h3>
        <p className="mt-2 text-[0.98rem] leading-relaxed text-navy-500 max-w-md">
          {state.message}
        </p>
      </div>
    );
  }

  const f = state.status === "error" ? state.fields ?? {} : {};

  return (
    <form action={formAction} className="grid gap-4">
      {/* honeypot */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="grid md:grid-cols-2 gap-4">
        <Field
          label="Nume / Asociație"
          name="nume"
          required
          placeholder="Ex: Asociația Primăverii 19"
          autoComplete="organization"
          defaultValue={f.nume}
        />
        <Field
          label="Telefon"
          name="telefon"
          type="tel"
          required
          placeholder="07xx xxx xxx"
          autoComplete="tel"
          defaultValue={f.telefon}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Field
          label="Email"
          name="email"
          type="email"
          required
          placeholder="nume@asociatie.ro"
          autoComplete="email"
          defaultValue={f.email}
        />
        <Field
          label="Număr apartamente"
          name="apartamente"
          type="number"
          placeholder="Ex: 42"
          defaultValue={f.apartamente}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Field
          label="Zonă / Sector"
          name="zona"
          as="select"
          options={sectors}
          placeholder="Alege sectorul"
          defaultValue={f.zona}
        />
        <Field
          label="Serviciu de interes"
          name="serviciu"
          as="select"
          options={services}
          placeholder="Alege serviciul"
          defaultValue={f.serviciu}
        />
      </div>

      <Field
        label="Mesaj"
        name="mesaj"
        as="textarea"
        required
        rows={5}
        placeholder="Spune-ne pe scurt situația asociației și ce anume cauți."
        defaultValue={f.mesaj}
      />

      <label className="flex items-start gap-3 text-[0.85rem] text-navy-500 leading-relaxed">
        <input
          type="checkbox"
          name="gdpr"
          required
          className="mt-1 h-4 w-4 shrink-0 rounded border-navy-900/20 text-navy-800 focus:ring-navy-800"
        />
        <span>
          Sunt de acord ca datele să fie prelucrate pentru a răspunde solicitării
          mele, conform politicii de confidențialitate. Nu transmitem datele
          către terți.
        </span>
      </label>

      {state.status === "error" && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.message}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={pending}
          className="btn btn-primary group disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {pending ? "Se trimite..." : "Trimite cererea"}
          <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
        <span className="text-xs text-navy-400">
          Răspuns în maxim 24 de ore lucrătoare.
        </span>
      </div>
    </form>
  );
}
