import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { company } from "@/lib/company";
import { navLinks } from "@/lib/data/nav";
import { services } from "@/lib/data/services";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-ivory-200/80">
      <div className="container-x pt-20 pb-10">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <Logo invert />
            <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-ivory-200/60">
              {company.tagline}
            </p>
            <div className="mt-6 flex flex-col gap-1 text-sm">
              <a
                href={company.phoneHref}
                className="text-ivory-100 hover:text-gold-400 transition-colors"
              >
                {company.phone}
              </a>
              <a
                href={company.emailHref}
                className="text-ivory-100 hover:text-gold-400 transition-colors"
              >
                {company.email}
              </a>
              <div className="mt-1 text-ivory-200/50">
                {company.address.street}, {company.address.city}
              </div>
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-gold-400">
              Navigare
            </div>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map((l) => {
                const isHash = l.href.startsWith("/#");
                const className =
                  "text-ivory-200/70 hover:text-ivory-50 transition-colors";
                return (
                  <li key={l.href}>
                    {isHash ? (
                      <a href={l.href} className={className}>
                        {l.label}
                      </a>
                    ) : (
                      <Link href={l.href} className={className}>
                        {l.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-gold-400">
              Servicii
            </div>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <a
                    href="/#servicii"
                    className="text-ivory-200/70 hover:text-ivory-50 transition-colors"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal info bar */}
        <div className="mt-14 pt-8 border-t border-ivory-200/10">
          <div className="grid md:grid-cols-12 gap-8">
            <div className="md:col-span-7">
              <div className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-gold-400">
                Date firmă
              </div>
              <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-xs text-ivory-200/65">
                <div>
                  <span className="text-ivory-200/45">Denumire · </span>
                  <span>{company.legalName}</span>
                </div>
                <div>
                  <span className="text-ivory-200/45">CUI · </span>
                  <span>{company.legal.cui}</span>
                </div>
                <div>
                  <span className="text-ivory-200/45">Reg. Com. · </span>
                  <span>{company.legal.regCom}</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 md:text-right">
              <div className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-gold-400">
                Protecția consumatorului
              </div>
              <div className="mt-4 flex flex-wrap md:justify-end gap-x-4 gap-y-2 text-xs">
                <a
                  href={company.anpc.main}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory-200/65 hover:text-ivory-100 underline underline-offset-2 decoration-ivory-200/30"
                >
                  ANPC
                </a>
                <a
                  href={company.anpc.sol}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory-200/65 hover:text-ivory-100 underline underline-offset-2 decoration-ivory-200/30"
                >
                  SAL
                </a>
                <a
                  href={company.anpc.odr}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory-200/65 hover:text-ivory-100 underline underline-offset-2 decoration-ivory-200/30"
                >
                  SOL / ODR
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-10 pt-6 border-t border-ivory-200/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="text-xs text-ivory-200/50">
            © {year} {company.legalName}. Toate drepturile rezervate.
          </div>
          <div className="flex flex-wrap gap-5 text-xs text-ivory-200/55">
            <Link
              href="/privacy"
              className="hover:text-ivory-200 transition-colors"
            >
              Politica de confidențialitate
            </Link>
            <Link
              href="/termeni"
              className="hover:text-ivory-200 transition-colors"
            >
              Termeni și condiții
            </Link>
            <Link
              href="/privacy#cookies"
              className="hover:text-ivory-200 transition-colors"
            >
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
