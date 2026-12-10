/** @vitest-environment happy-dom */
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { site } from "@/content/site";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { WhatsAppFloat } from "@/components/contact/WhatsAppFloat";

describe("call and WhatsApp controls", () => {
  it("uses the verified telephone and WhatsApp links", () => {
    render(
      <>
        <MobileActionBar />
        <WhatsAppFloat />
      </>,
    );

    expect(screen.getByRole("link", { name: "Anrufen" }).getAttribute("href")).toBe(
      site.phoneHref,
    );

    const whatsapp = screen.getAllByRole("link", { name: "WhatsApp" });
    expect(whatsapp.length).toBeGreaterThan(0);
    for (const link of whatsapp) {
      expect(link.getAttribute("href")).toBe(site.whatsappUrl);
      expect(link.getAttribute("target")).toBe("_blank");
    }
  });
});
