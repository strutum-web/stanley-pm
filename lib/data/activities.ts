export type ActivityCategory = {
  id: string;
  title: string;
  lead: string;
  groups: {
    title: string;
    items: string[];
  }[];
};

export const activityCategories: ActivityCategory[] = [
  {
    id: "financiar",
    title: "Financiar și contabil",
    lead: "Totul se așază într-o contabilitate corectă, documentată și ușor de verificat — pentru comitet, proprietari și orice control.",
    groups: [
      {
        title: "Contabilitate curentă",
        items: [
          "Verificare și plată facturi furnizori",
          "Înregistrare operațiuni contabile",
          "Registre rulment, reparații și fonduri speciale",
          "Balanțe lunare și situații de sinteză",
          "Întocmirea și depunerea Activ/Pasiv",
          "Consumuri individuale și repartizarea cotelor",
        ],
      },
      {
        title: "Liste de plată și încasări",
        items: [
          "Liste de plată conforme, emise la timp",
          "Casierie și evidența încasărilor",
          "Notificări și somații restanțieri",
          "Plan de recuperare pentru restanțe vechi",
          "Recuperare pe cale amiabilă sau juridică",
        ],
      },
      {
        title: "Raportare și relații cu autoritățile",
        items: [
          "Notificări ANAF, ITM, Primărie, Poliție",
          "Raport financiar lunar pentru comitet",
          "Pregătire situații anuale pentru AG",
          "Arhivare documente justificative",
          "Înscriere în cartea funciară, unde e cazul",
        ],
      },
    ],
  },
  {
    id: "operational",
    title: "Operațional și relația cu furnizorii",
    lead: "Coordonăm zilnic imobilul — de la o țeavă spartă la un contract de curățenie, de la citirea contoarelor la selectarea unei oferte.",
    groups: [
      {
        title: "Operațional curent",
        items: [
          "Citire contoare apă, căldură, gaz",
          "Intervenții urgente (țevi, bariere, lift, iluminat)",
          "Gestionarea reclamațiilor proprietarilor",
          "Actualizarea membrilor asociației",
          "Negociere contracte cu furnizorii",
          "Urmărirea calității serviciilor de curățenie",
          "Selectare ofertă reparații împreună cu furnizori",
        ],
      },
      {
        title: "Resurse umane și SSM",
        items: [
          "SSM / PM și medicina muncii",
          "Contracte individuale de muncă pentru personalul asociației",
          "Fișe de post, instructaje și sancțiuni",
          "Urmărirea prezenței și performanței",
        ],
      },
      {
        title: "Verificări proprii periodice",
        items: [
          "Testare grup electrogen + nivel fluide — săptămânal",
          "Verificare camere CCTV și spațiu stocare DVR",
          "Inspecție vizuală bazin apă + nivel",
          "Verificare pompă apă pluvială",
          "Test 30 sec iluminat de urgență — lunar",
          "Verificare stingătoare: sigiliu, presiune — trimestrial",
          "Verificare uși acces + lubrifiere amortizoare — trimestrial",
          "Inspecție captatori paratrăsnet — semestrial",
        ],
      },
    ],
  },
  {
    id: "tehnic",
    title: "Mentenanță tehnică și sisteme critice",
    lead: "Lucrăm cu firme autorizate ISU, ANRE și ISCIR. Sistemele critice funcționează predictibil, iar inspecțiile ne găsesc cu actele în regulă.",
    groups: [
      {
        title: "Siguranță la incendiu — firmă ISU autorizată",
        items: [
          "Verificare senzori fum și alarme — trimestrial",
          "Verificare hidranți și sprinklere — trimestrial",
          "Verificare desfumare și trape de evacuare — trimestrial",
          "Test pompe hidranți, presiune — semestrial",
          "Reîncărcare stingătoare și test — anual",
          "Test 3 ore iluminat de urgență — anual",
        ],
      },
      {
        title: "Instalații electrice — firmă ANRE autorizată",
        items: [
          "PRAM — măsurare rezistență împământare — anual",
          "Înlocuire acumulatori iluminat urgență",
          "Priză pământ paratrăsnet ≤10Ω — anual",
          "Verificare dispozitive protecție la supratensiune (SPD)",
        ],
      },
      {
        title: "Grup electrogen",
        items: [
          "Revizie anuală: filtre ulei, combustibil, aer",
          "Testare săptămânală a funcționării",
          "Verificare nivel fluide, baterii, conexiuni",
        ],
      },
      {
        title: "Structura clădirii — Legea 10/1995",
        items: [
          "Inspecție anuală structurală",
          "Fundații, planșee, beton armat, fisuri",
          "Hidroizolații subsol, acoperiș, pereți exteriori",
          "Documentare în cartea tehnică a construcției",
        ],
      },
      {
        title: "Hidrofor și instalații de apă",
        items: [
          "Verificare presiune, supape, pompe — trimestrial",
          "Curățare filtre și aerisire sistem",
          "Verificare convertizoare de frecvență",
          "Curățare rezervoare — anual",
          "Curățare canalizare cu jet de presiune — semestrial",
        ],
      },
      {
        title: "Acces, securitate și igienizare",
        items: [
          "Verificare și lubrifiere porți parcare — semestrial",
          "Sistem degivrare rampe — pregătire sezon rece",
          "DDD — dezinsecție, deratizare, dezinfecție — trimestrial",
          "Verificare interfon, control acces, CCTV",
        ],
      },
      {
        title: "Adăpost ALA — Legea 481/2004",
        items: [
          "Verificare uși etanșe și garnituri — lunar",
          "Verificare filtrare NBC și iluminat — lunar",
          "Completare Registru ALA Cap. 2 — lunar",
          "Mentenanță filtrare NBC, firmă autorizată — anual",
          "Verificare anuală: uși, ventilație, instalații electrice",
          "Registru ALA Cap. 3 — PV firmă atașat",
          "Gestionare utilizare alternativă + notificare ISU",
          "Disponibilitate pentru inspecție ISU în orice moment",
        ],
      },
    ],
  },
  {
    id: "guvernanta",
    title: "Guvernanță și documente",
    lead: "Asociația funcționează pe baza unor acte clare și a unor decizii luate corect. Noi asigurăm cadrul — comitetul decide.",
    groups: [
      {
        title: "Adunări și decizii",
        items: [
          "Pregătire și convocare Adunări Generale",
          "Redactare și arhivare procese-verbale",
          "Suport pentru ședințe periodice ale comitetului",
          "Urmărirea hotărârilor până la execuție",
        ],
      },
      {
        title: "Documente și reglementări",
        items: [
          "Statut, Regulament de ordine interioară actualizate",
          "Registre legale conforme ANAF / ANRSC",
          "Arhivă digitală organizată pe ani",
          "Pregătire pentru controale și audituri",
        ],
      },
      {
        title: "Juridic și recuperări",
        items: [
          "Urmărire juridică rău-platnici",
          "Somații, acțiuni în instanță prin avocați parteneri",
          "Punere în executare hotărâri judecătorești",
          "Relația cu executorii judecătorești",
        ],
      },
    ],
  },
  {
    id: "proprietari",
    title: "Relația cu proprietarii",
    lead: "Vizibil, clar, accesibil. Proprietarii au informațiile la care au dreptul — la timp și într-o formă pe care o pot înțelege.",
    groups: [
      {
        title: "Informare și acces la documente",
        items: [
          "Punct de contact dedicat și răspuns în maxim 24h lucrătoare",
          "Avizier fizic și digital cu informări periodice",
          "Tabel cote contribuție, afișat și accesibil",
          "Rapoarte lucrări tehnice efectuate",
          "Adeverințe pentru locatari",
        ],
      },
      {
        title: "Comunicare pe urgențe",
        items: [
          "Notificări clare pentru intervenții în imobil",
          "Avize pentru întreruperi de utilități",
          "Informare când sunt în lucru lucrări majore",
          "Răspuns coordonat la incidente",
        ],
      },
    ],
  },
];
