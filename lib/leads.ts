/**
 * Lead (contact request) model, validation and submission.
 *
 * Backend integration: set NEXT_PUBLIC_LEAD_ENDPOINT to a URL that accepts a
 * JSON POST of `LeadPayload` and responds with 2xx on success. Until then
 * `submitLead` reports `not-configured` and the UI says so honestly.
 */

export type LeadValues = {
  name: string;
  phone: string;
  /** Branch city id: "aktau" | "astana" */
  city: string;
  productType: string;
  comment: string;
  /** Honeypot — must stay empty. Hidden from people, often filled by bots. */
  website: string;
};

export type LeadErrors = Partial<Record<keyof LeadValues, string>>;

export type LeadPayload = Omit<LeadValues, "website"> & { source: string; createdAt: string };

export type SubmitResult = { ok: true } | { ok: false; reason: "not-configured" | "network" | "server" };

export const emptyLead: LeadValues = { name: "", phone: "", city: "", productType: "", comment: "", website: "" };

export const COMMENT_MAX = 1000;

export function validateLead(values: LeadValues): LeadErrors {
  const errors: LeadErrors = {};
  const name = values.name.trim();
  const digits = values.phone.replace(/\D/g, "");

  if (!name) errors.name = "Пожалуйста, укажите имя";
  else if (name.length < 2) errors.name = "Имя слишком короткое";

  if (!digits) errors.phone = "Укажите номер телефона";
  else if (digits.length < 10 || digits.length > 15) errors.phone = "Проверьте номер — например, +7 700 000 00 00";

  if (!values.city) errors.city = "Выберите город";

  if (!values.productType) errors.productType = "Выберите тип изделия";

  if (values.comment.length > COMMENT_MAX) errors.comment = `Не более ${COMMENT_MAX} символов`;

  return errors;
}

export async function submitLead(values: LeadValues): Promise<SubmitResult> {
  const endpoint = process.env.NEXT_PUBLIC_LEAD_ENDPOINT;
  if (!endpoint) return { ok: false, reason: "not-configured" };

  const payload: LeadPayload = {
    name: values.name.trim(),
    phone: values.phone.trim(),
    city: values.city,
    productType: values.productType,
    comment: values.comment.trim(),
    source: typeof window !== "undefined" ? window.location.href : "",
    createdAt: new Date().toISOString(),
  };

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return res.ok ? { ok: true } : { ok: false, reason: "server" };
  } catch {
    return { ok: false, reason: "network" };
  }
}
