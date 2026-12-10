import { describe, expect, it, vi } from "vitest";
import { createRateLimiter } from "@/lib/rate-limit";
import { parseInquiry, processInquiry, type Mailer } from "@/lib/inquiry";

const now = Date.parse("2026-06-15T10:00:00.000Z");

function inquiry(overrides: Record<string, unknown> = {}) {
  return {
    name: "Anna Beispiel",
    email: "anna@example.com",
    phone: "01590 7986729",
    customerType: "private",
    company: "Soll ignoriert werden",
    service: "winterdienst",
    location: "58095 Hagen",
    contactMethod: "phone",
    preferredDate: "",
    message: "Bitte um Rückruf.",
    website: "",
    startedAt: now - 5000,
    ...overrides,
  };
}

function mailer(result: Awaited<ReturnType<Mailer>> = { ok: true }): Mailer {
  return vi.fn(async () => result);
}

describe("quotation validation", () => {
  it("requires the visible fields and explains the gaps in German", () => {
    const parsed = parseInquiry(
      {
        name: "",
        email: "keine-mail",
        phone: "abc",
        customerType: "",
        company: "",
        service: "",
        location: "12",
        contactMethod: "",
        preferredDate: "gestern",
        message: "",
      },
      now,
    );

    expect(parsed.ok).toBe(false);
    if (!parsed.ok) {
      expect(parsed.fieldErrors.name).toBe("Bitte geben Sie Ihren Namen ein.");
      expect(parsed.fieldErrors.email).toBe(
        "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
      );
      expect(parsed.fieldErrors.phone).toBe(
        "Bitte geben Sie eine gültige Telefonnummer ein.",
      );
      expect(parsed.fieldErrors.customerType).toBe(
        "Bitte wählen Sie Privat oder Gewerbe.",
      );
      expect(parsed.fieldErrors.service).toBe("Bitte wählen Sie eine Leistung.");
      expect(parsed.fieldErrors.location).toBe(
        "Bitte geben Sie eine Adresse oder Postleitzahl ein.",
      );
      expect(parsed.fieldErrors.contactMethod).toBe(
        "Bitte wählen Sie, wie wir Sie erreichen sollen.",
      );
      expect(parsed.fieldErrors.preferredDate).toBe(
        "Bitte geben Sie ein gültiges Datum ein.",
      );
    }
  });

  it("drops a company name for private customers and rejects a past date", () => {
    const parsed = parseInquiry(inquiry(), now);
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.data.company).toBe("");
    }

    const past = parseInquiry(inquiry({ preferredDate: "2020-01-02" }), now);
    expect(past.ok).toBe(false);
    if (!past.ok) {
      expect(past.fieldErrors.preferredDate).toBe(
        "Bitte wählen Sie ein Datum ab heute.",
      );
    }
  });
});

describe("quotation submission", () => {
  it("sends a valid inquiry and reports success only after the mailer accepts it", async () => {
    const send = mailer();
    const result = await processInquiry(
      inquiry({ customerType: "business", company: "Beispiel GmbH" }),
      { ip: "203.0.113.5", now, requireStartedAt: true },
      send,
      createRateLimiter(10, 60_000),
    );

    expect(result).toEqual({ ok: true });
    expect(send).toHaveBeenCalledOnce();
    expect(vi.mocked(send).mock.calls[0]?.[0].company).toBe("Beispiel GmbH");
  });

  it("does not report success when mail is not configured or the delivery fails", async () => {
    const missing = mailer({ ok: false, reason: "not_configured" });
    const failed = mailer({ ok: false, reason: "send_failed" });
    const context = { ip: "203.0.113.6", now, requireStartedAt: true };

    const notConfigured = await processInquiry(
      inquiry(),
      context,
      missing,
      createRateLimiter(10, 60_000),
    );
    const sendFailed = await processInquiry(
      inquiry(),
      context,
      failed,
      createRateLimiter(10, 60_000),
    );

    expect(notConfigured.ok).toBe(false);
    expect(sendFailed.ok).toBe(false);
    if (!notConfigured.ok && !sendFailed.ok) {
      expect(notConfigured.status).toBe(503);
      expect(sendFailed.status).toBe(502);
      expect(notConfigured.message).not.toMatch(/angekommen/i);
      expect(sendFailed.message).not.toMatch(/angekommen/i);
    }
  });

  it("stops a filled honeypot, an instant submit, and a burst of requests", async () => {
    const send = mailer();
    const limiter = createRateLimiter(2, 60_000);
    const context = { ip: "203.0.113.7", now, requireStartedAt: true };

    const honeypot = await processInquiry(
      inquiry({ website: "https://spam.example" }),
      context,
      send,
      limiter,
    );
    const instant = await processInquiry(
      inquiry({ startedAt: now }),
      context,
      send,
      limiter,
    );

    expect(honeypot.ok).toBe(false);
    expect(instant.ok).toBe(false);
    expect(send).not.toHaveBeenCalled();

    const first = await processInquiry(inquiry(), context, send, limiter);
    const second = await processInquiry(inquiry(), context, send, limiter);
    const third = await processInquiry(inquiry(), context, send, limiter);

    expect(first.ok).toBe(true);
    expect(second.ok).toBe(true);
    expect(third.ok).toBe(false);
    if (!third.ok) {
      expect(third.code).toBe("rate_limited");
    }
  });
});
