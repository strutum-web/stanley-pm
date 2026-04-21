import { company } from "./company";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    name: company.name,
    alternateName: company.shortName,
    url: company.url,
    telephone: company.phone,
    email: company.email,
    foundingDate: String(company.foundedYear),
    areaServed: {
      "@type": "City",
      name: "București",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      postalCode: company.address.postalCode,
      addressLocality: company.address.city,
      addressCountry: "RO",
    },
    openingHours: "Mo-Fr 09:00-18:00",
    sameAs: [],
  };
}

export function serviceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Administrare imobiliară pentru asociații de proprietari",
    provider: {
      "@type": "Organization",
      name: company.name,
      url: company.url,
    },
    areaServed: "București",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicii Stanley Property Management",
      itemListElement: [
        "Relația cu proprietarii",
        "Administrare financiară",
        "Administrare operațională",
        "Conformitate și documente",
        "Mentenanță tehnică și sisteme critice",
      ].map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name },
      })),
    },
  };
}

export function faqJsonLd(
  items: { question: string; answer: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: i.answer,
      },
    })),
  };
}
