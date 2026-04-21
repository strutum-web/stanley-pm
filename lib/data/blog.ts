export type BlogPost = {
  slug: string;
  category: "Legislație" | "Tehnic" | "Financiar" | "Guvernanță";
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "checklist-schimbare-administrator",
    category: "Legislație",
    title: "Checklist pentru schimbarea administratorului",
    excerpt:
      "Pașii practici, documentele de cerut și greșelile frecvente care costă timp și nervi la o schimbare de administrator.",
    readTime: "8 min",
    date: "2026-03-12",
  },
  {
    slug: "calendar-mentenanta-bloc",
    category: "Tehnic",
    title: "Calendar anual de mentenanță pentru blocuri",
    excerpt:
      "Ce trebuie programat, cine verifică și cum nu scapi obligațiile dintre două avarii — cu repere lunare.",
    readTime: "11 min",
    date: "2026-02-28",
  },
  {
    slug: "fond-rulment-explicat",
    category: "Financiar",
    title: "Fondul de rulment, explicat pe scurt",
    excerpt:
      "Cum îl calculezi corect, cum îl prezinți proprietarilor și cum eviți discuțiile sterile din jurul lui.",
    readTime: "6 min",
    date: "2026-02-14",
  },
];
