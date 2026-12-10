import { z } from "zod";
import { services, type Service } from "@/content/services";
import { berlinDateISO } from "@/lib/hours";
import { inquiryRateLimit } from "@/lib/rate-limit";

const serviceSlugs = services.map((service) => service.slug) as [
  Service["slug"],
  ...Service["slug"][],
];

export const customerTypes = ["private", "business"] as const;
export const contactMethods = ["phone", "email", "whatsapp"] as const;

export const customerTypeLabels = {
  private: "Privat",
  business: "Gewerbe",
} as const;

export const contactMethodLabels = {
  phone: "Telefon",
  email: "E-Mail",
  whatsapp: "WhatsApp",
} as const;

const inquiryFields = {
  name: z
    .string()
    .trim()
    .min(2, "Bitte geben Sie Ihren Namen ein.")
    .max(80, "Der Name ist zu lang."),
  email: z
    .string()
    .trim()
    .max(120, "Die E-Mail-Adresse ist zu lang.")
    .email("Bitte geben Sie eine gültige E-Mail-Adresse ein."),
  phone: z
    .string()
    .trim()
    .max(30, "Die Telefonnummer ist zu lang.")
    .refine(isPlausiblePhone, "Bitte geben Sie eine gültige Telefonnummer ein."),
  customerType: z.enum(customerTypes, {
    message: "Bitte wählen Sie Privat oder Gewerbe.",
  }),
  company: z.string().trim().max(80, "Der Firmenname ist zu lang."),
  service: z.enum(serviceSlugs, {
    message: "Bitte wählen Sie eine Leistung.",
  }),
  location: z
    .string()
    .trim()
    .min(4, "Bitte geben Sie eine Adresse oder Postleitzahl ein.")
    .max(120, "Die Angabe zum Ort ist zu lang."),
  contactMethod: z.enum(contactMethods, {
    message: "Bitte wählen Sie, wie wir Sie erreichen sollen.",
  }),
  preferredDate: z.string().trim().max(10, "Bitte geben Sie ein gültiges Datum ein."),
  message: z.string().trim().max(1000, "Die Nachricht darf höchstens 1000 Zeichen haben."),
} satisfies z.ZodRawShape;

const inquirySchema = z.object(inquiryFields);

export type InquiryField = keyof typeof inquiryFields;
export type InquiryData = z.infer<typeof inquirySchema>;
export type FieldErrors = Partial<Record<InquiryField, string>>;

export type Mailer = (
  inquiry: InquiryData,
) => Promise<{ ok: true } | { ok: false; reason: "not_configured" | "send_failed" }>;

export type InquiryResult =
  | { ok: true }
  | {
      ok: false;
      status: number;
      code: "validation" | "spam" | "rate_limited" | "not_configured" | "send_failed";
      message: string;
      fieldErrors?: FieldErrors;
    };

const GENERIC_REJECTION =
  "Die Anfrage konnte nicht gesendet werden. Bitte prüfen Sie Ihre Angaben oder rufen Sie uns an.";

const DELIVERY_FAILURE =
  "Die Anfrage kann gerade nicht zugestellt werden. Bitte rufen Sie uns an oder schreiben Sie per WhatsApp.";

export function isPlausiblePhone(value: string) {
  if (!/^[0-9+()\-\s/]+$/.test(value)) {
    return false;
  }
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export function isIsoDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const [year, month, day] = value.split("-").map(Number);
  const utc = new Date(Date.UTC(year, month - 1, day));
  return (
    utc.getUTCFullYear() === year &&
    utc.getUTCMonth() === month - 1 &&
    utc.getUTCDate() === day
  );
}

export function fieldErrorsFrom(error: z.ZodError): FieldErrors {
  const fieldErrors: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !(key in fieldErrors)) {
      fieldErrors[key as InquiryField] = issue.message;
    }
  }
  return fieldErrors;
}

function withOptionalDefaults(input: unknown) {
  if (typeof input !== "object" || input === null) {
    return input;
  }
  const record = input as Record<string, unknown>;
  return {
    ...record,
    company: typeof record.company === "string" ? record.company : "",
    preferredDate: typeof record.preferredDate === "string" ? record.preferredDate : "",
    message: typeof record.message === "string" ? record.message : "",
  };
}

export function parseInquiry(
  input: unknown,
  now: number,
): { ok: true; data: InquiryData } | { ok: false; fieldErrors: FieldErrors } {
  const parsed = inquirySchema.safeParse(withOptionalDefaults(input));
  const fieldErrors = parsed.success ? {} : fieldErrorsFrom(parsed.error);
  const preferredDate =
    parsed.success
      ? parsed.data.preferredDate
      : typeof input === "object" &&
          input !== null &&
          "preferredDate" in input &&
          typeof input.preferredDate === "string"
        ? input.preferredDate.trim()
        : "";

  if (preferredDate) {
    if (!isIsoDate(preferredDate)) {
      fieldErrors.preferredDate = "Bitte geben Sie ein gültiges Datum ein.";
    } else if (preferredDate < berlinDateISO(new Date(now))) {
      fieldErrors.preferredDate = "Bitte wählen Sie ein Datum ab heute.";
    }
  }

  if (!parsed.success || Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }

  return {
    ok: true,
    data: {
      ...parsed.data,
      company: parsed.data.customerType === "business" ? parsed.data.company : "",
    },
  };
}

function startedAtFrom(input: unknown) {
  if (typeof input !== "object" || input === null || !("startedAt" in input)) {
    return null;
  }
  const value = input.startedAt;
  const number = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(number) || number <= 0) {
    return null;
  }
  return number;
}

function websiteFrom(input: unknown) {
  if (typeof input !== "object" || input === null || !("website" in input)) {
    return "";
  }
  return typeof input.website === "string" ? input.website : "";
}

const MIN_FILL_MS = 3000;
const MAX_AGE_MS = 2 * 60 * 60 * 1000;

export function timingIsHuman(startedAt: number, now: number) {
  const elapsed = now - startedAt;
  return elapsed >= MIN_FILL_MS && elapsed <= MAX_AGE_MS && startedAt <= now + 1000;
}

export async function processInquiry(
  input: unknown,
  context: { ip: string; now: number; requireStartedAt: boolean },
  mailer: Mailer,
  limiter = inquiryRateLimit,
): Promise<InquiryResult> {
  if (websiteFrom(input).trim()) {
    return { ok: false, status: 400, code: "spam", message: GENERIC_REJECTION };
  }

  const startedAt = startedAtFrom(input);
  const mustCheckTime = context.requireStartedAt || startedAt !== null;
  if (mustCheckTime && (startedAt === null || !timingIsHuman(startedAt, context.now))) {
    return { ok: false, status: 400, code: "spam", message: GENERIC_REJECTION };
  }

  const parsed = parseInquiry(input, context.now);
  if (!parsed.ok) {
    return {
      ok: false,
      status: 400,
      code: "validation",
      message: "Bitte prüfen Sie die markierten Felder.",
      fieldErrors: parsed.fieldErrors,
    };
  }

  if (!limiter.allow(context.ip || "unknown", context.now)) {
    return {
      ok: false,
      status: 429,
      code: "rate_limited",
      message:
        "Es wurden zu viele Anfragen gesendet. Bitte versuchen Sie es später erneut oder rufen Sie uns an.",
    };
  }

  const sent = await mailer(parsed.data);
  if (sent.ok) {
    return { ok: true };
  }

  return {
    ok: false,
    status: sent.reason === "not_configured" ? 503 : 502,
    code: sent.reason,
    message: DELIVERY_FAILURE,
  };
}

export function serviceTitle(slug: string) {
  return services.find((service) => service.slug === slug)?.title ?? slug;
}
