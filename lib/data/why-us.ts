export type Differentiator = {
  title: string;
  description: string;
  icon: "shield" | "chart" | "doc" | "calendar" | "users" | "sparkle";
};

export const differentiators: Differentiator[] = [
  {
    title: "Claritate financiară",
    description:
      "Fiecare leu este explicat. Rapoarte lunare pe care le poate citi oricine, nu doar contabilul.",
    icon: "chart",
  },
  {
    title: "Ritual de mentenanță",
    description:
      "Calendar anual, verificări periodice și parteneri autorizați. Fără surprize ISU sau ISCIR.",
    icon: "calendar",
  },
  {
    title: "Documente în ordine",
    description:
      "Arhivă digitală, registre conforme, hotărâri semnate. Gata pentru audit, nu doar „pe birou”.",
    icon: "doc",
  },
  {
    title: "Comunicare normală",
    description:
      "Răspundem clar și la timp. Fără să fim prieteni peste noapte, dar nici reci și birocratici.",
    icon: "users",
  },
  {
    title: "Responsabilitate asumată",
    description:
      "Urmărim fiecare lucrare până la închidere. Dacă am ridicat-o, o ducem până la capăt.",
    icon: "shield",
  },
  {
    title: "Mai puține surprize",
    description:
      "Predictibilitate în costuri, intervenții și termene. Administrare fără improvizație.",
    icon: "sparkle",
  },
];
