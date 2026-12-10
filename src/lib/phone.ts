export const WHATSAPP_GREETING =
  "Hallo GlanzPro, ich interessiere mich für Ihre Dienstleistungen und möchte gerne ein kostenloses Angebot erhalten.";

/** German mobile numbers: 015x, 016x, or 017x, 11 or 12 digits including the trunk 0. */
const GERMAN_MOBILE = /^01[5-7]\d{8,9}$/;

export function germanMobileToE164(input: string): string {
  const digits = input.replace(/\D/g, "");
  if (!GERMAN_MOBILE.test(digits)) {
    throw new Error("The business phone number is not a valid German mobile number.");
  }
  return `+49${digits.slice(1)}`;
}

export function whatsAppUrl(e164: string): string {
  const digits = e164.replace(/\D/g, "");
  if (!/^49[1-9]\d{6,12}$/.test(digits)) {
    throw new Error("The WhatsApp number is not in international format.");
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(WHATSAPP_GREETING)}`;
}
