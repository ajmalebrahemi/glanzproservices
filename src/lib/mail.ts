import nodemailer from "nodemailer";
import {
  contactMethodLabels,
  customerTypeLabels,
  serviceTitle,
  type InquiryData,
} from "@/lib/inquiry";

export type MailConfig = {
  host: string;
  port: number;
  user: string;
  password: string;
  from: string;
  to: string;
};

type MailTransport = {
  sendMail: (options: {
    from: string;
    to: string;
    replyTo: string;
    subject: string;
    text: string;
  }) => Promise<unknown>;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readValue(name: string) {
  const value = process.env[name]?.trim() ?? "";
  return value.length > 0 ? value : null;
}

export function readMailConfig(): MailConfig | null {
  const host = readValue("SMTP_HOST");
  const portValue = readValue("SMTP_PORT");
  const user = readValue("SMTP_USER");
  const password = readValue("SMTP_PASSWORD");
  const from = readValue("QUOTE_FROM_EMAIL");
  const to = readValue("QUOTE_TO_EMAIL");
  const port = portValue ? Number(portValue) : Number.NaN;

  if (!host || !user || !password || !from || !to) {
    return null;
  }
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    return null;
  }
  if (!EMAIL.test(from) || !EMAIL.test(to)) {
    return null;
  }

  return { host, port, user, password, from, to };
}

function headerValue(value: string, max = 80) {
  return (value.split(/[\r\n]/)[0] ?? "").trim().slice(0, max);
}

export function formatInquiry(inquiry: InquiryData) {
  const lines = [
    "Neue Angebotsanfrage über die Website",
    "",
    `Name: ${inquiry.name}`,
    `E-Mail: ${inquiry.email}`,
    `Telefon: ${inquiry.phone}`,
    `Kundentyp: ${customerTypeLabels[inquiry.customerType]}`,
  ];

  if (inquiry.customerType === "business" && inquiry.company) {
    lines.push(`Firma: ${inquiry.company}`);
  }

  lines.push(
    `Leistung: ${serviceTitle(inquiry.service)}`,
    `Ort: ${inquiry.location}`,
    `Kontaktweg: ${contactMethodLabels[inquiry.contactMethod]}`,
    `Wunschtermin: ${inquiry.preferredDate || "—"}`,
    `Nachricht: ${inquiry.message || "—"}`,
  );

  return lines.join("\n");
}

export async function sendQuoteEmail(
  inquiry: InquiryData,
  createTransport: (config: MailConfig) => MailTransport = (config) =>
    nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.port === 465,
      auth: {
        user: config.user,
        pass: config.password,
      },
    }),
): Promise<{ ok: true } | { ok: false; reason: "not_configured" | "send_failed" }> {
  const config = readMailConfig();
  if (!config) {
    return { ok: false, reason: "not_configured" };
  }

  try {
    const transport = createTransport(config);
    await transport.sendMail({
      from: config.from,
      to: config.to,
      replyTo: headerValue(inquiry.email, 120),
      subject: `Angebotsanfrage: ${headerValue(inquiry.name)}`,
      text: formatInquiry(inquiry),
    });
    return { ok: true };
  } catch {
    return { ok: false, reason: "send_failed" };
  }
}
