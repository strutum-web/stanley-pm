"use server";

export type ContactState =
  | { status: "idle" }
  | { status: "success"; message: string }
  | { status: "error"; message: string; fields?: Record<string, string> };

function s(v: FormDataEntryValue | null): string {
  return typeof v === "string" ? v.trim() : "";
}

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const nume = s(formData.get("nume"));
  const telefon = s(formData.get("telefon"));
  const email = s(formData.get("email"));
  const apartamente = s(formData.get("apartamente"));
  const zona = s(formData.get("zona"));
  const serviciu = s(formData.get("serviciu"));
  const mesaj = s(formData.get("mesaj"));
  const gdpr = formData.get("gdpr");

  // Simple honeypot
  if (s(formData.get("website"))) {
    return { status: "success", message: "Mesajul a fost trimis." };
  }

  const fields: Record<string, string> = {
    nume,
    telefon,
    email,
    apartamente,
    zona,
    serviciu,
    mesaj,
  };

  if (!nume || !telefon || !email || !mesaj) {
    return {
      status: "error",
      message: "Te rugăm completează numele, telefonul, emailul și mesajul.",
      fields,
    };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      status: "error",
      message: "Adresa de email nu pare validă.",
      fields,
    };
  }

  if (!gdpr) {
    return {
      status: "error",
      message: "Avem nevoie de acordul tău GDPR pentru a procesa cererea.",
      fields,
    };
  }

  // In producție: trimite email / salvează în CRM / webhook etc.
  // Pentru v1, confirmăm primirea cererii.
  return {
    status: "success",
    message:
      "Mulțumim! Am primit cererea. Un coleg te va contacta în următoarele 24 de ore lucrătoare.",
  };
}
