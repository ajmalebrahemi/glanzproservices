import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import { servicePages } from "@/content/service-pages";
import { publicRoutes } from "@/content/navigation";
import { services } from "@/content/services";

const staticIndexable = [
  {
    title: "GlanzProServices · Gebäudereinigung in Hagen",
    description:
      "Reinigungsfirma in Hagen für Haushalte, Büros und Gewerbe. GlanzProServices, Telefon 01590 7986729 oder kostenloses Angebot.",
  },
  {
    title: "Dienstleistungen",
    description:
      "Glas- und Fensterreinigung, Grundreinigung, Büroreinigung, Unterhaltsreinigung, Treppenhaus, Gebäudereinigung, Winterdienst, Dachrinnen, Solar, kleine Reparaturen und kleine Umzüge.",
  },
  {
    title: "Über uns",
    description:
      "GlanzProServices ist das Reinigungsunternehmen von Rahimullah Aryoubi in Hagen. Für Privathaushalte und Unternehmen.",
  },
  {
    title: "Referenzen",
    description:
      "Kundenstimmen und Projektfotos von GlanzProServices werden veröffentlicht, sobald sie geprüft und freigegeben sind.",
  },
  {
    title: "Einsatzgebiet",
    description:
      "GlanzProServices sitzt in Hagen und arbeitet in Dortmund, Iserlohn, Schwerte und der Umgebung. Bis 70 km nur nach Absprache.",
  },
  {
    title: "Kontakt",
    description:
      "GlanzProServices, Hochstraße 12, 58095 Hagen. Telefon 01590 7986729. Montag bis Samstag 08:00–18:00, Sonntag geschlossen.",
  },
  {
    title: "Kostenloses Angebot",
    description:
      "Kostenloses Angebot bei GlanzProServices anfordern. Formular, Telefon 01590 7986729 oder WhatsApp.",
  },
];

describe("indexable metadata", () => {
  const serviceMeta = services.map((service) => servicePages[service.slug]);
  const titles = [
    ...staticIndexable.map((page) => page.title),
    ...serviceMeta.map((page) => page.metaTitle),
  ];
  const descriptions = [
    ...staticIndexable.map((page) => page.description),
    ...serviceMeta.map((page) => page.metaDescription),
  ];

  it("gives every indexable page its own title and description", () => {
    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);
    for (const description of descriptions) {
      expect(description.length).toBeGreaterThan(70);
      expect(description.length).toBeLessThan(200);
    }
  });

  it("links related services without pointing a page at itself", () => {
    const slugs = new Set(services.map((service) => service.slug));
    for (const service of services) {
      const related = servicePages[service.slug].related;
      expect(related.length).toBeGreaterThan(0);
      for (const slug of related) {
        expect(slugs.has(slug)).toBe(true);
        expect(slug).not.toBe(service.slug);
      }
    }
  });

  it("lists every service page in the sitemap and keeps the API out of robots", () => {
    const paths = publicRoutes.map((route) => route.path);
    for (const service of services) {
      expect(paths).toContain(`/leistungen/${service.slug}`);
    }
    expect(paths).not.toContain("/einsatzgebiet/dortmund");
    expect(robots().rules).toMatchObject({
      allow: "/",
      disallow: "/api/",
    });
  });
});
