export type Service = {
  slug: string;
  title: string;
  summary: string;
  includes: string[];
  benefit: string;
  icon:
    | "users"
    | "chart"
    | "building"
    | "doc"
    | "wrench";
};

export const services: Service[] = [
  {
    slug: "relatia-cu-proprietarii",
    title: "Relația cu proprietarii",
    summary:
      "Punct de contact constant, comunicare clară și transparență în deciziile asociației.",
    includes: [
      "Canal unic de comunicare dedicat",
      "Răspuns în maxim 24 de ore lucrătoare",
      "Ședințe și convocări organizate riguros",
      "Raportare lunară către comitet",
    ],
    benefit:
      "Proprietarii știu la cine apelează, ce se întâmplă și când — fără zvonuri, fără tensiuni inutile.",
    icon: "users",
  },
  {
    slug: "administrare-financiara",
    title: "Administrare financiară",
    summary:
      "Contabilitate corectă, încasări la zi și o imagine reală asupra banilor asociației.",
    includes: [
      "Liste de plată conforme, emise la timp",
      "Încasări, restanțe și notificări automate",
      "Casă, bancă, situații lunare și anuale",
      "Dashboard financiar pentru comitet",
    ],
    benefit:
      "Claritate financiară: fiecare sumă are o explicație, iar comitetul vede în timp real starea asociației.",
    icon: "chart",
  },
  {
    slug: "administrare-operationala",
    title: "Administrare operațională",
    summary:
      "Coordonăm zilnic operațiunile imobilului și supraveghem furnizorii până la finalizare.",
    includes: [
      "Relația cu furnizorii și verificarea facturilor",
      "Intervenții planificate și de urgență",
      "Registrul de lucrări și reparații",
      "Coordonare curățenie, deratizare, dezinfecție",
    ],
    benefit:
      "Lucrurile nu „cad între scaune”. Fiecare lucrare este urmărită până la recepție și achitare.",
    icon: "building",
  },
  {
    slug: "conformitate-si-documente",
    title: "Conformitate și documente",
    summary:
      "Actele asociației sunt complete, la zi și ușor de consultat — oricând, de către oricine are dreptul.",
    includes: [
      "Statut, ROI și hotărâri actualizate",
      "Registre legale conforme ANAF / ANRSC",
      "Arhivă digitală organizată pe ani",
      "Pregătire pentru controale și audituri",
    ],
    benefit:
      "O asociație în regulă, cu documente apărabile — mai puțin stres pentru președinte și comitet.",
    icon: "doc",
  },
  {
    slug: "mentenanta-tehnica",
    title: "Mentenanță tehnică și sisteme critice",
    summary:
      "Calendar de mentenanță pentru lift, hidrofor, ISU, acoperiș, instalații — cu parteneri autorizați.",
    includes: [
      "Plan anual de mentenanță preventivă",
      "Contracte cu parteneri autorizați ISU / ISCIR",
      "Verificări periodice documentate",
      "Răspuns de urgență 24/7 pentru avarii",
    ],
    benefit:
      "Sistemele critice funcționează predictibil, iar intervențiile nu mai apar „din senin” la cel mai prost moment.",
    icon: "wrench",
  },
];
