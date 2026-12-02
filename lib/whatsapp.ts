import { site } from "@/content/site";

/**
 * Build a wa.me link to the business WhatsApp number, with an optional
 * prefilled message (falls back to site.whatsappDefaultMessage).
 */
export function buildWhatsAppLink(message?: string): string {
  const text = (message ?? site.whatsappDefaultMessage).trim();
  const base = `https://wa.me/${site.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

/** tel: href for a phone number in E.164 form */
export function telHref(e164: string): string {
  return `tel:${e164}`;
}
