export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  building: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Am schimbat administratorul după ani de improvizație. Cu Stanley PM, primele 60 de zile au adus ordine în acte, claritate în liste și un calendar real de mentenanță. Pentru prima dată, ședințele de comitet durează 30 de minute, nu trei ore.",
    author: "M. Ionescu",
    role: "Președinte asociație",
    building: "Imobil 42 apartamente · Sector 1",
  },
  {
    quote:
      "Apreciez cel mai mult disciplina operațională. Fiecare sesizare intră într-un registru, primește termen și revine cu un răspuns documentat. Nu mai trebuie să sun eu după nimeni.",
    author: "R. Preda",
    role: "Membru comitet executiv",
    building: "Ansamblu 3 scări · Sector 3",
  },
  {
    quote:
      "Transparența financiară a făcut diferența. Vedem în raportul lunar exact unde merg banii, iar restanțele se recuperează constant, fără scandal. Proprietarii au prins încredere în comitet din nou.",
    author: "A. Dumitrescu",
    role: "Președinte asociație",
    building: "Bloc rezidențial · Sector 2",
  },
];
