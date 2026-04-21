"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

const STORAGE_KEY = "spm-cookies-v1";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      if (!v) setVisible(true);
    } catch {
      // ignore
    }
  }, []);

  const decide = (choice: "accept" | "reject") => {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // ignore
    }
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Preferințe cookies"
      className={cn(
        "fixed bottom-4 left-4 right-4 md:left-6 md:right-auto md:max-w-md z-50 transition-all duration-300",
        visible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-4 pointer-events-none",
      )}
    >
      <div className="rounded-2xl bg-navy-900 text-ivory-100 shadow-[0_20px_50px_-20px_rgba(5,11,24,0.7)] border border-ivory-200/10 p-5 md:p-6">
        <div className="font-display text-lg font-medium">
          Folosim cookie-uri esențiale.
        </div>
        <p className="mt-2 text-sm leading-relaxed text-ivory-200/75">
          Le folosim pentru funcționarea corectă a site-ului și, opțional,
          pentru a înțelege cum este folosit. Puteți alege doar strictul
          necesar.
        </p>
        <div className="mt-5 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => decide("accept")}
            className="btn btn-gold text-sm"
          >
            Accept
          </button>
          <button
            type="button"
            onClick={() => decide("reject")}
            className="btn btn-outline text-sm"
          >
            Doar necesare
          </button>
        </div>
      </div>
    </div>
  );
}
