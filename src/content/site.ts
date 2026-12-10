import { germanMobileToE164, whatsAppUrl } from "@/lib/phone";

/**
 * Confirmed business facts only.
 * Legal form, email, VAT ID, register data, and insurance are intentionally absent.
 */

const phoneE164 = germanMobileToE164("01590 7986729");

export const site = {
  brand: "GlanzPro",
  name: "GlanzProServices",
  trade: "Gebäudereinigung",
  slogan: "Sauberkeit, auf die Sie sich verlassen können.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.glanzproservices.de",
  locale: "de_DE" as const,
  owner: "Rahimullah Aryoubi",
  street: "Hochstraße 12",
  postalCode: "58095",
  city: "Hagen",
  country: "Deutschland",
  countryCode: "DE",
  phoneDisplay: "01590 7986729",
  phoneHref: `tel:${phoneE164}`,
  phoneE164,
  whatsappUrl: whatsAppUrl(phoneE164),
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Hochstra%C3%9Fe%2012%2C%2058095%20Hagen",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Hochstra%C3%9Fe%2012%2C%2058095%20Hagen%2C%20Deutschland&hl=de&z=15&output=embed",
  hoursDays: "Montag–Samstag",
  hoursTime: "08:00–18:00",
  closedDays: "Sonntag",
  closedTime: "Geschlossen",
  radiusNote: "Auf Anfrage im Umkreis von bis zu 70 km.",
} as const;

export const socialLinks = [
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/reel/DgNzdxwtXfF/?hvrq=MWp6cXEwZmsxZXFvcA==",
  },
  {
    id: "tiktok",
    label: "TikTok",
    href: "https://vm.tiktok.com/ZGd4m4cxW/",
  },
] as const;

export const fullAddress = `${site.street}, ${site.postalCode} ${site.city}`;
