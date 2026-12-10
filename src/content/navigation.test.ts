import { describe, expect, it } from "vitest";
import { legalNavigation, mainNavigation, publicRoutes } from "@/content/navigation";

describe("navigation", () => {
  it("links the public pages", () => {
    expect(mainNavigation.map((item) => item.href)).toEqual([
      "/",
      "/leistungen",
      "/ueber-uns",
      "/referenzen",
      "/einsatzgebiet",
      "/kontakt",
    ]);
    expect(legalNavigation.map((item) => item.href)).toEqual([
      "/impressum",
      "/datenschutz",
    ]);
  });

  it("publishes the quotation page and keeps legal pages out of the sitemap", () => {
    const paths = publicRoutes.map((route) => route.path);
    expect(paths).toContain("/angebot");
    expect(paths).not.toContain("/impressum");
    expect(paths).not.toContain("/datenschutz");
    expect(paths).not.toContain("/api/angebot");
  });
});
