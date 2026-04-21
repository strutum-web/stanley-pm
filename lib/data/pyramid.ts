export type PyramidBlock = {
  title: string;
  tags: { label: string; accent?: "firm" | "admin" | "default" }[];
};

export type PyramidLevel = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  note?: string;
  palette: {
    bg: string;
    border: string;
    text: string;
    tagBg: string;
    tagText: string;
    tagFirmBg?: string;
    tagFirmText?: string;
    eyebrow: string;
  };
  blocks: PyramidBlock[];
};

export const pyramidLevels: PyramidLevel[] = [
  {
    id: "proprietari",
    eyebrow: "Vizibil proprietarilor",
    title: "Ce văd proprietarii",
    subtitle: "Casierie · AG · Avizier · Rapoarte",
    palette: {
      bg: "#FAECE7",
      border: "#F0997B",
      text: "#993C1D",
      tagBg: "#F5C4B3",
      tagText: "#712B13",
      eyebrow: "#D85A30",
    },
    blocks: [
      {
        title: "Informare și transparență",
        tags: [
          { label: "Casierie – plata întreținerii" },
          { label: "Tabel cote contribuție – avizier" },
          { label: "Adunarea Generală a Asociației" },
          { label: "Informări periodice proprietari" },
          { label: "Plan mentenanță general – afișat" },
          { label: "Rapoarte lucrări tehnice efectuate" },
          { label: "Avizier – intervenții urgente" },
          { label: "Adeverințe locatari" },
        ],
      },
    ],
  },
  {
    id: "comitet",
    eyebrow: "Vizibil comitetului",
    title: "Ce vede comitetul executiv",
    subtitle: "Bugete · Oferte · Juridic · Contracte mentenanță",
    palette: {
      bg: "#FAEEDA",
      border: "#FAC775",
      text: "#854F0B",
      tagBg: "#FAC775",
      tagText: "#633806",
      eyebrow: "#BA7517",
    },
    blocks: [
      {
        title: "Guvernanță și decizie",
        tags: [
          { label: "Buget anual asociație" },
          { label: "Pregătire și convocare AG" },
          { label: "Regulament de ordine interioară" },
          { label: "Ședințe periodice comitet" },
          { label: "Urmărire juridică rău-platnici" },
          { label: "Verificare documente contabile" },
        ],
      },
      {
        title: "Mentenanță și contracte tehnice",
        tags: [
          { label: "Centralizator activități tehnice anuale" },
          { label: "Aprobarea ofertelor firme autorizate" },
          { label: "Contracte: ISU, ANRE, DDD, deratizare" },
          { label: "Registru contracte mentenanță" },
          { label: "Aprobare buget lucrări structurale" },
          { label: "Inspecții ISU – urmărire măsuri" },
        ],
      },
    ],
  },
  {
    id: "financiar",
    eyebrow: "Administrator · Financiar",
    title: "Administrare financiară",
    subtitle: "Facturi · Registre · Somații · ANAF · Raportări",
    note: "Invizibil proprietarilor",
    palette: {
      bg: "#E1F5EE",
      border: "#9FE1CB",
      text: "#085041",
      tagBg: "#9FE1CB",
      tagText: "#04342C",
      eyebrow: "#0F6E56",
    },
    blocks: [
      {
        title: "Contabilitate și raportare",
        tags: [
          { label: "Verificare și plată facturi furnizori" },
          { label: "Înregistrare operațiuni contabile" },
          { label: "Registre rulment, reparații, speciale" },
          { label: "Activ și Pasiv – întocmire și depunere" },
          { label: "Notificări ANAF, ITM, Primărie, Poliție" },
          { label: "Transmitere somații restanțieri" },
          { label: "Întocmire consumuri individuale" },
          { label: "Arhivare documente" },
          { label: "Înscriere în cartea funciară" },
        ],
      },
      {
        title: "Evidență financiară mentenanță",
        tags: [
          { label: "Plată contracte ISU, ANRE, DDD" },
          { label: "Evidență contracte firme autorizate" },
          { label: "Buget lucrări tehnice anuale" },
          { label: "Registru cheltuieli mentenanță echipamente" },
          { label: "Urmărire garanții lucrări efectuate" },
        ],
      },
    ],
  },
  {
    id: "operational",
    eyebrow: "Administrator · Operațional",
    title: "Administrare operațională",
    subtitle: "Reparații · Furnizori · Contoare · RU · Reclamații · Urgențe",
    note: "Invizibil proprietarilor",
    palette: {
      bg: "#E6F1FB",
      border: "#B5D4F4",
      text: "#0C447C",
      tagBg: "#B5D4F4",
      tagText: "#042C53",
      eyebrow: "#185FA5",
    },
    blocks: [
      {
        title: "Operațional curent",
        tags: [
          { label: "Citire contoare apă, căldură, gaz" },
          { label: "Intervenții urgente (țevi, bariere, lift)" },
          { label: "Gestionare reclamații proprietari" },
          { label: "Actualizare membri asociație" },
          { label: "Negociere contracte furnizori" },
          { label: "Urmărire calitate servicii curățenie" },
          { label: "SSM / PM – medicina muncii" },
          { label: "Contracte individuale de muncă" },
          { label: "Sancțiuni și urmărire angajați" },
          { label: "Selectare ofertă reparații cu furnizori" },
          { label: "Verificare modificări proprietăți (PRAM)" },
        ],
      },
      {
        title: "Verificări proprii — săptămânale și lunare",
        tags: [
          { label: "Testare grup electrogen + nivel fluide (săpt.)" },
          { label: "Verificare camere CCTV + spațiu stocare DVR" },
          { label: "Curățare lentile CCTV" },
          { label: "Inspecție vizuală bazin apă + nivel" },
          { label: "Verificare pompă apă pluvială" },
          { label: "Test 30 sec iluminat urgență (lunar)" },
          { label: "Verificare interfon (lunar)" },
          { label: "Verificare stingătoare – sigiliu + presiune (trim.)" },
          { label: "Verificare uși acces + lubrifiere amortizoare (trim.)" },
          { label: "Verificare terasă + hidroizolație (trim.)" },
          { label: "Curățare rigolă rampă parcare (trim.)" },
          { label: "Inspecție captatori paratrăsnet (sem.)" },
          { label: "Documentare Registru ALA Cap. 2 (lunar)" },
          { label: "Verificare uși etanșe + filtrare + iluminat ALA (lunar)" },
        ],
      },
    ],
  },
  {
    id: "tehnic",
    eyebrow: "Administrator · Tehnic + Firme autorizate",
    title: "Mentenanță tehnică și Adăpost ALA",
    subtitle: "Zeci de sisteme · Firme autorizate ISU / ANRE",
    note: "Complet invizibil proprietarilor — cel mai mare volum de muncă",
    palette: {
      bg: "#EEEDFE",
      border: "#AFA9EC",
      text: "#3C3489",
      tagBg: "#CECBF6",
      tagText: "#26215C",
      tagFirmBg: "#AFA9EC",
      tagFirmText: "#26215C",
      eyebrow: "#534AB7",
    },
    blocks: [
      {
        title: "Siguranță la incendiu — firmă ISU",
        tags: [
          { label: "Verificare senzori fum + alarme (trim.)", accent: "firm" },
          { label: "Verificare hidranți + sprinklere (trim.)", accent: "firm" },
          { label: "Verificare desfumare + trape evacuare (trim.)", accent: "firm" },
          { label: "Test pompe hidranți – presiune (sem.)", accent: "firm" },
          { label: "Reîncărcare stingătoare + test (anual)", accent: "firm" },
          { label: "Test 3 ore iluminat urgență (anual)", accent: "firm" },
        ],
      },
      {
        title: "Instalații electrice — firmă ANRE",
        tags: [
          { label: "PRAM – măsurare rezistență împământare (anual)", accent: "firm" },
          { label: "Înlocuire acumulatori iluminat urgență", accent: "firm" },
          { label: "Priză pământ paratrăsnet ≤10Ω (anual)", accent: "firm" },
          { label: "Verificare SPD – dispozitive supratensiune", accent: "firm" },
        ],
      },
      {
        title: "Grup electrogen",
        tags: [
          { label: "Revizie anuală: filtre ulei, combustibil, aer", accent: "firm" },
          { label: "Testare săptămânală funcționare + fluide", accent: "admin" },
        ],
      },
      {
        title: "Structura clădirii",
        tags: [
          { label: "Inspecție anuală structurală – Legea 10/1995", accent: "firm" },
          { label: "Fundații, planșee, beton armat, fisuri", accent: "firm" },
          { label: "Hidroizolații subsol, acoperiș, pereți", accent: "firm" },
        ],
      },
      {
        title: "Hidrofor și instalații apă",
        tags: [
          { label: "Verificare presiune, supape, pompe (trim.)", accent: "firm" },
          { label: "Curățare filtre + aerisire sistem", accent: "firm" },
          { label: "Verificare convertizoare frecvență", accent: "firm" },
          { label: "Curățare rezervoare (anual)", accent: "firm" },
          { label: "Curățare canalizare + jet presiune (sem.)", accent: "firm" },
          { label: "Verificare pompe hidranți (sem.)", accent: "firm" },
        ],
      },
      {
        title: "Acces și securitate",
        tags: [
          { label: "Verificare + lubrifiere porți parcare (sem.)", accent: "firm" },
          { label: "Sistem degivrare rampe (oct–mart.)", accent: "admin" },
          { label: "DDD – dezinsecție, deratizare, dezinfecție (trim.)", accent: "admin" },
        ],
      },
      {
        title: "Adăpost ALA — Legea 481/2004",
        tags: [
          { label: "Verificare uși etanșe + garnituri (lunar)", accent: "admin" },
          { label: "Verificare filtrare NBC + iluminat (lunar)", accent: "admin" },
          { label: "Completare Registru ALA Cap.2 (lunar)", accent: "admin" },
          { label: "Mentenanță filtrare NBC – firmă autorizată (anual)", accent: "firm" },
          { label: "Verificare uși, ventilație, electric (anual)", accent: "firm" },
          { label: "Registru ALA Cap.3 – PV firmă atașat", accent: "firm" },
          { label: "Utilizare alternativă – notificare ISU", accent: "admin" },
          { label: "Disponibil inspecție ISU oricând", accent: "admin" },
        ],
      },
    ],
  },
];
