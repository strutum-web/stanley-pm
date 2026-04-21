"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { navLinks } from "@/lib/data/nav";
import { IconArrow, IconMenu, IconX } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-colors duration-300",
        scrolled
          ? "bg-ivory-50/85 backdrop-blur-md border-b border-navy-900/10"
          : "bg-transparent",
      )}
    >
      <div className="container-x flex h-20 items-center justify-between">
        <Link href="/" aria-label="Stanley Property Management">
          <Logo />
        </Link>

        <nav className="hidden lg:flex items-center gap-9">
          {navLinks.map((l) => {
            const isHash = l.href.startsWith("/#");
            const className =
              "relative text-sm font-medium text-navy-700 hover:text-navy-900 transition-colors after:absolute after:left-0 after:-bottom-1.5 after:h-px after:w-0 after:bg-gold-500 after:transition-all hover:after:w-full";
            return isHash ? (
              <a key={l.href} href={l.href} className={className}>
                {l.label}
              </a>
            ) : (
              <Link key={l.href} href={l.href} className={className}>
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a href="/#contact" className="btn btn-primary text-sm">
            Solicită ofertă
            <IconArrow className="h-4 w-4" />
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Închide meniul" : "Deschide meniul"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-md border border-navy-900/10 bg-white/70 text-navy-800 backdrop-blur"
        >
          {open ? <IconX className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "lg:hidden fixed inset-x-0 top-20 bottom-0 z-40 origin-top transition-all duration-300",
          open
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-2 pointer-events-none",
        )}
      >
        <div className="h-full bg-ivory-50 border-t border-navy-900/10 overflow-y-auto">
          <div className="container-x py-8 flex flex-col gap-1">
            {navLinks.map((l) => {
              const isHash = l.href.startsWith("/#");
              const className =
                "flex items-center justify-between py-4 border-b border-navy-900/5 text-lg font-medium text-navy-800";
              return isHash ? (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={className}
                >
                  {l.label}
                  <IconArrow className="h-4 w-4 text-navy-400" />
                </a>
              ) : (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={className}
                >
                  {l.label}
                  <IconArrow className="h-4 w-4 text-navy-400" />
                </Link>
              );
            })}
            <a
              href="/#contact"
              onClick={() => setOpen(false)}
              className="btn btn-primary mt-6 w-full justify-center"
            >
              Solicită ofertă
              <IconArrow className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
