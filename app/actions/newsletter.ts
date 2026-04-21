"use server";

export type NewsletterState =
  | { status: "idle" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

export async function subscribeNewsletter(
  _prev: NewsletterState,
  formData: FormData,
): Promise<NewsletterState> {
  const email = String(formData.get("email") ?? "").trim();
  const consent = formData.get("consent");

  if (formData.get("company")) {
    return { status: "success", message: "Abonarea a fost înregistrată." };
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: "error", message: "Introdu o adresă de email validă." };
  }
  if (!consent) {
    return { status: "error", message: "Acordul GDPR este obligatoriu." };
  }

  // În producție: salvează în CRM / Mailchimp / webhook
  return {
    status: "success",
    message:
      "Mulțumim! Te vom contacta doar când avem ceva util de spus — checklist-uri, actualizări legislative, ghiduri practice.",
  };
}
