import { services } from "@/content/services";

export const mainNavigation = [
  { href: "/", label: "Startseite" },
  { href: "/leistungen", label: "Dienstleistungen" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/referenzen", label: "Referenzen" },
  { href: "/einsatzgebiet", label: "Einsatzgebiet" },
  { href: "/kontakt", label: "Kontakt" },
] as const;

export const legalNavigation = [
  { href: "/impressum", label: "Impressum" },
  { href: "/datenschutz", label: "Datenschutz" },
] as const;

export const publicRoutes = [
  { path: "/", changeFrequency: "monthly" as const, priority: 1 },
  { path: "/leistungen", changeFrequency: "monthly" as const, priority: 0.8 },
  ...services.map((service) => ({
    path: `/leistungen/${service.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  })),
  { path: "/ueber-uns", changeFrequency: "yearly" as const, priority: 0.6 },
  { path: "/referenzen", changeFrequency: "monthly" as const, priority: 0.4 },
  { path: "/einsatzgebiet", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/kontakt", changeFrequency: "yearly" as const, priority: 0.7 },
  { path: "/angebot", changeFrequency: "yearly" as const, priority: 0.9 },
] as const;
