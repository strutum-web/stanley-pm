export type Resource = {
  title: string;
  description: string;
  type: string;
  /** Set when the document is published. While undefined, the card is rendered as inert. */
  href?: string;
  comingSoon?: boolean;
};

export const resources: Resource[] = [
  {
    title: "Checklist transfer administrator",
    description:
      "Lista exactă de documente, solduri și contracte de cerut la schimbarea administratorului.",
    type: "PDF · 2 pagini",
    comingSoon: true,
  },
  {
    title: "Calendar mentenanță anuală",
    description:
      "Ce verificări obligatorii se fac lunar, trimestrial și anual într-un imobil standard.",
    type: "PDF · calendar tipăribil",
    comingSoon: true,
  },
  {
    title: "Model notificare restanțieri",
    description:
      "Template de notificare conformă, cu termenul legal și informațiile obligatorii.",
    type: "DOCX · editabil",
    comingSoon: true,
  },
  {
    title: "Ghid scurt Legea 196/2018",
    description:
      "Rezumat util pentru comitet: drepturi, obligații, AG și raportări obligatorii.",
    type: "PDF · ghid practic",
    comingSoon: true,
  },
];
