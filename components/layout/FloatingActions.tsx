"use client";

import { useEffect, useState } from "react";
import { IconArrowUp, IconPhone, IconWhatsApp } from "@/components/ui/Icon";
import { company } from "@/lib/company";
import { cn } from "@/lib/cn";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <button
        type="button"
        onClick={toTop}
        aria-label="Înapoi sus"
        className={cn(
          "h-12 w-12 grid place-items-center rounded-full border border-navy-900/10 bg-white text-navy-800 shadow-[0_8px_24px_-10px_rgba(13,27,52,0.35)] transition-all duration-300",
          showTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-3 pointer-events-none",
        )}
      >
        <IconArrowUp className="h-5 w-5" />
      </button>

      <a
        href={company.phoneHref}
        aria-label="Sună acum"
        className="h-12 w-12 grid place-items-center rounded-full bg-navy-900 text-gold-400 shadow-[0_8px_24px_-10px_rgba(13,27,52,0.45)] hover:bg-navy-800 transition-colors"
      >
        <IconPhone className="h-5 w-5" />
      </a>

      <a
        href={company.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="h-12 w-12 grid place-items-center rounded-full bg-[#25d366] text-white shadow-[0_8px_24px_-10px_rgba(37,211,102,0.6)] hover:brightness-95 transition-all"
      >
        <IconWhatsApp className="h-6 w-6" />
      </a>
    </div>
  );
}
