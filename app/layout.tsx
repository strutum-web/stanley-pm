import type { Metadata, Viewport } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { company } from "@/lib/company";
import { organizationJsonLd, serviceJsonLd } from "@/lib/jsonld";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  display: "swap",
  axes: ["opsz", "SOFT"],
});

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: `${company.shortName} · Administrare imobiliară premium în București`,
    template: `%s · ${company.shortName}`,
  },
  description:
    "Stanley Property Management — administrare imobiliară disciplinată pentru asociații de proprietari din București. Financiar, tehnic și operațional, cu transparență reală.",
  keywords: [
    "administrare imobiliară București",
    "administrare asociație de proprietari",
    "schimbare administrator bloc",
    "property management București",
    "administrator bloc Sector 1",
    "contabilitate asociație proprietari",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "ro_RO",
    url: company.url,
    siteName: company.shortName,
    title: `${company.shortName} · Administrare imobiliară premium în București`,
    description:
      "Administrare financiară, tehnică și operațională pentru asociații de proprietari, cu rigoare și raportare periodică.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${company.shortName} · Administrare imobiliară premium`,
    description:
      "Partener disciplinat de property management pentru asociații de proprietari din București.",
  },
  robots: {
    index: true,
    follow: true,
  },
  authors: [{ name: company.name }],
  category: "Property Management",
};

export const viewport: Viewport = {
  themeColor: "#081123",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = [organizationJsonLd(), serviceJsonLd()];

  return (
    <html
      lang="ro"
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory-50 text-navy-900">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
