import { describe, expect, it } from "vitest";
import { site } from "@/content/site";
import { WHATSAPP_GREETING, germanMobileToE164 } from "@/lib/phone";

describe("contact actions", () => {
  it("turns the business number into a tel link and a WhatsApp chat", () => {
    expect(germanMobileToE164(site.phoneDisplay)).toBe("+4915907986729");
    expect(site.phoneHref).toBe("tel:+4915907986729");

    const url = new URL(site.whatsappUrl);
    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe("/4915907986729");
    expect(url.searchParams.get("text")).toBe(WHATSAPP_GREETING);
  });

  it("rejects a number that is not a German mobile", () => {
    expect(() => germanMobileToE164("02331 123456")).toThrow();
  });
});
