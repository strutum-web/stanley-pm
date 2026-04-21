"use client";

import { useActionState } from "react";
import {
  subscribeNewsletter,
  type NewsletterState,
} from "@/app/actions/newsletter";
import { IconArrow, IconCheck, IconMail } from "@/components/ui/Icon";

const initial: NewsletterState = { status: "idle" };

export function Newsletter() {
  const [state, formAction, pending] = useActionState(
    subscribeNewsletter,
    initial,
  );

  return (
    <section className="relative bg-navy-900 text-ivory-100 overflow-hidden">
      <div
        aria-hidden
        className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-gold-500/10 blur-3xl pointer-events-none"
      />
      <div className="container-x py-20 md:py-24 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6">
          <span className="eyebrow !text-gold-400">Noutăți utile</span>
          <h2 className="mt-4 font-display text-3xl md:text-[2.25rem] font-semibold leading-tight text-ivory-50">
            Un email scurt, doar când chiar e ceva de spus.
          </h2>
          <p className="mt-4 text-[0.98rem] leading-relaxed text-ivory-200/75 max-w-md">
            Fără newsletter săptămânal. Primești doar lucrurile practice:
            checklist-uri, actualizări legislative și ghiduri care se aplică
            direct în administrare.
          </p>
        </div>

        <div className="lg:col-span-6">
          {state.status === "success" ? (
            <div className="rounded-2xl border border-gold-400/40 bg-gold-400/5 p-6 md:p-8">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-gold-500 text-navy-900">
                <IconCheck className="h-5 w-5" strokeWidth={2.5} />
              </div>
              <div className="mt-4 font-display text-xl font-medium text-ivory-50">
                Gata — te-am adăugat.
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ivory-200/75">
                {state.message}
              </p>
            </div>
          ) : (
            <form action={formAction} className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <IconMail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-ivory-200/50" />
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="adresa@email.ro"
                    autoComplete="email"
                    className="w-full rounded-lg bg-white/5 border border-ivory-200/15 pl-12 pr-4 py-4 text-[0.95rem] text-ivory-50 placeholder:text-ivory-200/40 focus:border-gold-400 focus:bg-white/10 outline-none transition-colors"
                  />
                </div>
                {/* honeypot */}
                <input
                  type="text"
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                <button
                  type="submit"
                  disabled={pending}
                  className="btn btn-gold shrink-0 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {pending ? "..." : "Abonează-mă"}
                  <IconArrow className="h-4 w-4" />
                </button>
              </div>
              <label className="flex items-start gap-3 text-[0.8rem] leading-relaxed text-ivory-200/60">
                <input
                  type="checkbox"
                  name="consent"
                  required
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-ivory-200/30 bg-white/5"
                />
                <span>
                  Sunt de acord să primesc actualizări utile. Mă pot dezabona
                  oricând, dintr-un singur click.
                </span>
              </label>
              {state.status === "error" && (
                <div className="rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                  {state.message}
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
