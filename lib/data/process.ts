export type ProcessStep = {
  step: string;
  title: string;
  duration: string;
  description: string;
  deliverables: string[];
};

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Audit rapid",
    duration: "3 – 5 zile",
    description:
      "Analizăm situația reală a asociației: financiar, tehnic și documentar. Nu promitem nimic până nu vedem clar unde vă aflați.",
    deliverables: [
      "Diagnostic financiar sintetic",
      "Inventar tehnic și al lucrărilor în derulare",
      "Lista documentelor lipsă sau expirate",
    ],
  },
  {
    step: "02",
    title: "Predare – primire",
    duration: "10 – 14 zile",
    description:
      "Preluăm ordonat de la administratorul anterior: acte, solduri, contracte, chei, acces la conturi și furnizori. Totul inventariat și semnat.",
    deliverables: [
      "Proces-verbal de predare-primire detaliat",
      "Transfer conturi, semnături și parole",
      "Notificare formală a furnizorilor",
    ],
  },
  {
    step: "03",
    title: "Stabilizare",
    duration: "30 – 60 zile",
    description:
      "Punem lucrurile pe făgaș: liste de plată corecte, restanțe clarificate, documentele aduse la zi, lucrările urgente rezolvate în ordine.",
    deliverables: [
      "Prima listă de plată emisă conform",
      "Notificări restanțe și plan de recuperare",
      "Plan imediat de intervenții pe urgențe",
    ],
  },
  {
    step: "04",
    title: "Calendar de mentenanță",
    duration: "continuu",
    description:
      "Construim ritmul anual: mentenanțe planificate, verificări obligatorii, raportări lunare către comitet. Previzibil, documentat, verificabil.",
    deliverables: [
      "Plan anual de mentenanță preventivă",
      "Raport lunar către comitet",
      "Ședință trimestrială de status",
    ],
  },
];
