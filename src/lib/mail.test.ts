import { afterEach, describe, expect, it, vi } from "vitest";
import type { InquiryData } from "@/lib/inquiry";
import { formatInquiry, readMailConfig, sendQuoteEmail, type MailConfig } from "@/lib/mail";

const KEYS = [
  "SMTP_HOST",
  "SMTP_PORT",
  "SMTP_USER",
  "SMTP_PASSWORD",
  "QUOTE_FROM_EMAIL",
  "QUOTE_TO_EMAIL",
] as const;

const inquiry: InquiryData = {
  name: "Anna Beispiel",
  email: "anna@example.com",
  phone: "01590 7986729",
  customerType: "private",
  company: "",
  service: "winterdienst",
  location: "58095 Hagen",
  contactMethod: "phone",
  preferredDate: "",
  message: "",
};

function clearMailEnv() {
  for (const key of KEYS) {
    delete process.env[key];
  }
}

function fillMailEnv() {
  process.env.SMTP_HOST = "smtp.example.com";
  process.env.SMTP_PORT = "587";
  process.env.SMTP_USER = "mailer";
  process.env.SMTP_PASSWORD = "secret";
  process.env.QUOTE_FROM_EMAIL = "anfrage@example.com";
  process.env.QUOTE_TO_EMAIL = "postfach@example.com";
}

describe("quote email", () => {
  afterEach(() => {
    clearMailEnv();
  });

  it("stays unconfigured until every SMTP value is present", async () => {
    clearMailEnv();
    const createTransport = vi.fn();
    expect(readMailConfig()).toBeNull();
    await expect(sendQuoteEmail(inquiry, createTransport)).resolves.toEqual({
      ok: false,
      reason: "not_configured",
    });
    expect(createTransport).not.toHaveBeenCalled();
  });

  it("hands a real message to the configured transport", async () => {
    fillMailEnv();
    const sendMail = vi.fn<
      (message: { to: string; replyTo: string; text: string }) => Promise<{ messageId: string }>
    >(async () => ({ messageId: "1" }));
    const createTransport = vi.fn<(config: MailConfig) => { sendMail: typeof sendMail }>(
      () => ({ sendMail }),
    );

    await expect(sendQuoteEmail(inquiry, createTransport)).resolves.toEqual({ ok: true });

    expect(createTransport.mock.calls[0]?.[0].password).toBe("secret");
    expect(sendMail).toHaveBeenCalledOnce();
    const message = sendMail.mock.calls[0]?.[0];
    expect(message?.to).toBe("postfach@example.com");
    expect(message?.replyTo).toBe("anna@example.com");
    expect(message?.text).toContain("Leistung: Winterdienst");
    expect(message?.text).not.toContain("Firma:");
    expect(formatInquiry({ ...inquiry, customerType: "business", company: "Beispiel GmbH" })).toContain(
      "Firma: Beispiel GmbH",
    );
  });

  it("removes line breaks from the subject and reply address", async () => {
    fillMailEnv();
    const sendMail = vi.fn<
      (message: { subject: string; replyTo: string }) => Promise<unknown>
    >(async () => ({ messageId: "1" }));
    await sendQuoteEmail(
      {
        ...inquiry,
        name: "Anna\r\nBcc: other@example.com",
        email: "anna@example.com\nBcc: other@example.com",
      },
      () => ({ sendMail }),
    );
    const message = sendMail.mock.calls[0]?.[0];
    expect(message?.subject).toBe("Angebotsanfrage: Anna");
    expect(message?.replyTo).toBe("anna@example.com");
  });

  it("reports a delivery failure without claiming success", async () => {
    fillMailEnv();
    const createTransport = vi.fn(() => ({
      sendMail: vi.fn(async () => {
        throw new Error("connection refused");
      }),
    }));

    await expect(sendQuoteEmail(inquiry, createTransport)).resolves.toEqual({
      ok: false,
      reason: "send_failed",
    });
  });
});
