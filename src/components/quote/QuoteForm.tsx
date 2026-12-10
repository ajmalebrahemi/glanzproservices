"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { services } from "@/content/services";
import { site } from "@/content/site";
import {
  parseInquiry,
  type FieldErrors,
  type InquiryField,
} from "@/lib/inquiry";
import { berlinDateISO } from "@/lib/hours";
import { buttonClasses } from "@/components/ui/Button";

type QuoteFormProps = {
  initialService?: string;
  heading?: string;
  intro?: string;
};

type FormValues = {
  name: string;
  email: string;
  phone: string;
  customerType: "" | "private" | "business";
  company: string;
  service: string;
  location: string;
  contactMethod: "" | "phone" | "email" | "whatsapp";
  preferredDate: string;
  message: string;
};

const EMPTY: FormValues = {
  name: "",
  email: "",
  phone: "",
  customerType: "",
  company: "",
  service: "",
  location: "",
  contactMethod: "",
  preferredDate: "",
  message: "",
};

const FIELD_ORDER: InquiryField[] = [
  "name",
  "email",
  "phone",
  "customerType",
  "company",
  "service",
  "location",
  "contactMethod",
  "preferredDate",
  "message",
];

function controlClass(invalid: boolean) {
  return `w-full min-h-11 border bg-white px-3 text-base text-navy-950 ${
    invalid ? "border-danger" : "border-line"
  }`;
}

export function QuoteForm({
  initialService = "",
  heading = "Ihre Angaben",
  intro = "Nennen Sie die Leistung, den Ort und wie wir Sie erreichen sollen.",
}: QuoteFormProps) {
  const formId = useId();
  const [values, setValues] = useState<FormValues>({
    ...EMPTY,
    service: initialService,
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [website, setWebsite] = useState("");
  const startedAtRef = useRef<HTMLInputElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (startedAtRef.current) {
      startedAtRef.current.value = String(Date.now());
    }
    if (dateRef.current) {
      dateRef.current.min = berlinDateISO(new Date());
    }
  }, []);

  function update<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    const next = { ...values, [key]: value };
    if (key === "customerType" && value !== "business") {
      next.company = "";
    }
    setValues(next);
    if (errors[key as InquiryField]) {
      const parsed = parseInquiry(next, Date.now());
      setErrors((current) => {
        const copy = { ...current };
        const message = parsed.ok ? undefined : parsed.fieldErrors[key as InquiryField];
        if (message) {
          copy[key as InquiryField] = message;
        } else {
          delete copy[key as InquiryField];
        }
        return copy;
      });
    }
  }

  function onBlur(field: InquiryField) {
    const parsed = parseInquiry(values, Date.now());
    setErrors((current) => {
      const copy = { ...current };
      const message = parsed.ok ? undefined : parsed.fieldErrors[field];
      if (message) {
        copy[field] = message;
      } else {
        delete copy[field];
      }
      return copy;
    });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = parseInquiry(values, Date.now());
    if (!parsed.ok) {
      setErrors(parsed.fieldErrors);
      setFormError("Bitte prüfen Sie die markierten Felder.");
      const first = FIELD_ORDER.find((field) => parsed.fieldErrors[field]);
      if (first) {
        document.getElementById(`${formId}-${first}`)?.focus();
      }
      return;
    }

    setStatus("submitting");
    setFormError("");

    try {
      const response = await fetch("/api/angebot", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          accept: "application/json",
        },
        body: JSON.stringify({
          ...parsed.data,
          website,
          startedAt: Number(startedAtRef.current?.value),
        }),
      });
      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        fieldErrors?: FieldErrors;
      } | null;

      if (response.ok && data?.ok === true) {
        setStatus("success");
        return;
      }

      setStatus("idle");
      if (data?.fieldErrors) {
        setErrors(data.fieldErrors);
      }
      setFormError(
        data?.message ||
          "Die Anfrage konnte nicht gesendet werden. Bitte rufen Sie uns an oder schreiben Sie per WhatsApp.",
      );
    } catch {
      setStatus("idle");
      setFormError(
        "Die Anfrage konnte nicht gesendet werden. Bitte rufen Sie uns an oder schreiben Sie per WhatsApp.",
      );
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="border border-line bg-white p-6 sm:p-8">
        <h2 className="font-display text-3xl font-medium text-navy-950">
          Anfrage gesendet
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          Ihre Anfrage ist angekommen. Wir melden uns über den von Ihnen
          gewählten Weg.
        </p>
      </div>
    );
  }

  const errorId = (field: InquiryField) => `${formId}-${field}-error`;

  return (
    <form
      method="post"
      action="/api/angebot"
      onSubmit={onSubmit}
      noValidate
      aria-busy={status === "submitting"}
      className="border border-line bg-white p-6 sm:p-8"
    >
      <h2 className="font-display text-3xl font-medium text-navy-950">{heading}</h2>
      <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-navy-950">
          Vollständiger Name
          <input
            id={`${formId}-name`}
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            onBlur={() => onBlur("name")}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? errorId("name") : undefined}
            required
            className={`mt-2 ${controlClass(Boolean(errors.name))}`}
          />
          {errors.name ? (
            <span id={errorId("name")} className="mt-2 block font-normal text-danger">
              {errors.name}
            </span>
          ) : null}
        </label>

        <label className="block text-sm font-semibold text-navy-950">
          E-Mail-Adresse
          <input
            id={`${formId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            onBlur={() => onBlur("email")}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? errorId("email") : undefined}
            required
            className={`mt-2 ${controlClass(Boolean(errors.email))}`}
          />
          {errors.email ? (
            <span id={errorId("email")} className="mt-2 block font-normal text-danger">
              {errors.email}
            </span>
          ) : null}
        </label>

        <label className="block text-sm font-semibold text-navy-950">
          Telefonnummer
          <input
            id={`${formId}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            onBlur={() => onBlur("phone")}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? errorId("phone") : undefined}
            required
            className={`mt-2 ${controlClass(Boolean(errors.phone))}`}
          />
          {errors.phone ? (
            <span id={errorId("phone")} className="mt-2 block font-normal text-danger">
              {errors.phone}
            </span>
          ) : null}
        </label>

        <fieldset
          className="min-w-0"
          aria-invalid={errors.customerType ? true : undefined}
          aria-describedby={errors.customerType ? errorId("customerType") : undefined}
        >
          <legend className="text-sm font-semibold text-navy-950">Kundentyp</legend>
          <div className="mt-2 flex flex-col gap-2">
            <label className="inline-flex min-h-11 items-center gap-3 text-base font-normal">
              <input
                id={`${formId}-customerType`}
                type="radio"
                name="customerType"
                value="private"
                checked={values.customerType === "private"}
                onChange={() => update("customerType", "private")}
                onBlur={() => onBlur("customerType")}
                required
              />
              Privat
            </label>
            <label className="inline-flex min-h-11 items-center gap-3 text-base font-normal">
              <input
                type="radio"
                name="customerType"
                value="business"
                checked={values.customerType === "business"}
                onChange={() => update("customerType", "business")}
                onBlur={() => onBlur("customerType")}
              />
              Gewerbe
            </label>
          </div>
          {errors.customerType ? (
            <span id={errorId("customerType")} className="mt-2 block text-sm font-normal text-danger">
              {errors.customerType}
            </span>
          ) : null}
        </fieldset>

        {values.customerType === "business" ? (
          <label className="block text-sm font-semibold text-navy-950 sm:col-span-2">
            Firmenname
            <span className="ml-2 font-normal text-muted">optional</span>
            <input
              id={`${formId}-company`}
              name="company"
              autoComplete="organization"
              value={values.company}
              onChange={(event) => update("company", event.target.value)}
              onBlur={() => onBlur("company")}
              aria-invalid={errors.company ? true : undefined}
              aria-describedby={errors.company ? errorId("company") : undefined}
              className={`mt-2 ${controlClass(Boolean(errors.company))}`}
            />
            {errors.company ? (
              <span id={errorId("company")} className="mt-2 block font-normal text-danger">
                {errors.company}
              </span>
            ) : null}
          </label>
        ) : null}

        <label className="block text-sm font-semibold text-navy-950 sm:col-span-2">
          Gewünschte Leistung
          <select
            id={`${formId}-service`}
            name="service"
            value={values.service}
            onChange={(event) => update("service", event.target.value)}
            onBlur={() => onBlur("service")}
            aria-invalid={errors.service ? true : undefined}
            aria-describedby={errors.service ? errorId("service") : undefined}
            required
            className={`mt-2 ${controlClass(Boolean(errors.service))}`}
          >
            <option value="">Bitte wählen</option>
            {services.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.title}
              </option>
            ))}
          </select>
          {errors.service ? (
            <span id={errorId("service")} className="mt-2 block font-normal text-danger">
              {errors.service}
            </span>
          ) : null}
        </label>

        <label className="block text-sm font-semibold text-navy-950 sm:col-span-2">
          Adresse oder Postleitzahl
          <input
            id={`${formId}-location`}
            name="location"
            autoComplete="street-address"
            value={values.location}
            onChange={(event) => update("location", event.target.value)}
            onBlur={() => onBlur("location")}
            aria-invalid={errors.location ? true : undefined}
            aria-describedby={
              errors.location
                ? `${formId}-location-hint ${errorId("location")}`
                : `${formId}-location-hint`
            }
            required
            className={`mt-2 ${controlClass(Boolean(errors.location))}`}
          />
          <span id={`${formId}-location-hint`} className="mt-2 block font-normal text-muted">
            Straße und Ort oder nur die Postleitzahl.
          </span>
          {errors.location ? (
            <span id={errorId("location")} className="mt-2 block font-normal text-danger">
              {errors.location}
            </span>
          ) : null}
        </label>

        <fieldset
          className="min-w-0 sm:col-span-2"
          aria-invalid={errors.contactMethod ? true : undefined}
          aria-describedby={errors.contactMethod ? errorId("contactMethod") : undefined}
        >
          <legend className="text-sm font-semibold text-navy-950">
            Bevorzugter Kontaktweg
          </legend>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:gap-6">
            {(
              [
                ["phone", "Telefon"],
                ["email", "E-Mail"],
                ["whatsapp", "WhatsApp"],
              ] as const
            ).map(([value, label], index) => (
              <label
                key={value}
                className="inline-flex min-h-11 items-center gap-3 text-base font-normal"
              >
                <input
                  id={index === 0 ? `${formId}-contactMethod` : undefined}
                  type="radio"
                  name="contactMethod"
                  value={value}
                  checked={values.contactMethod === value}
                  onChange={() => update("contactMethod", value)}
                  onBlur={() => onBlur("contactMethod")}
                  required={index === 0}
                />
                {label}
              </label>
            ))}
          </div>
          {errors.contactMethod ? (
            <span
              id={errorId("contactMethod")}
              className="mt-2 block text-sm font-normal text-danger"
            >
              {errors.contactMethod}
            </span>
          ) : null}
        </fieldset>

        <label className="block text-sm font-semibold text-navy-950">
          Wunschtermin
          <span className="ml-2 font-normal text-muted">optional</span>
          <input
            id={`${formId}-preferredDate`}
            ref={dateRef}
            name="preferredDate"
            type="date"
            value={values.preferredDate}
            onChange={(event) => update("preferredDate", event.target.value)}
            onBlur={() => onBlur("preferredDate")}
            aria-invalid={errors.preferredDate ? true : undefined}
            aria-describedby={errors.preferredDate ? errorId("preferredDate") : undefined}
            className={`mt-2 ${controlClass(Boolean(errors.preferredDate))}`}
          />
          {errors.preferredDate ? (
            <span
              id={errorId("preferredDate")}
              className="mt-2 block font-normal text-danger"
            >
              {errors.preferredDate}
            </span>
          ) : null}
        </label>

        <label className="block text-sm font-semibold text-navy-950 sm:col-span-2">
          Nachricht
          <span className="ml-2 font-normal text-muted">optional</span>
          <textarea
            id={`${formId}-message`}
            name="message"
            rows={4}
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            onBlur={() => onBlur("message")}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? errorId("message") : undefined}
            className={`mt-2 py-3 ${controlClass(Boolean(errors.message))}`}
          />
          {errors.message ? (
            <span id={errorId("message")} className="mt-2 block font-normal text-danger">
              {errors.message}
            </span>
          ) : null}
        </label>
      </div>

      <div inert aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <input
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>
      <input ref={startedAtRef} type="hidden" name="startedAt" defaultValue="" />

      <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted">
        Pflichtangaben sind Name, E-Mail, Telefon, Kundentyp, Leistung, Ort und
        Kontaktweg. Sie dienen nur der Antwort auf diese Anfrage. Die Website
        speichert sie nicht in einer eigenen Datenbank. Wenn der Versand
        eingerichtet ist, geht die Anfrage an das Postfach von {site.name}. Eine
        Aufbewahrungsfrist für dieses Postfach ist noch nicht festgelegt. Es
        werden keine Analyse-Cookies gesetzt. Weitere Hinweise stehen in der{" "}
        <Link href="/datenschutz" className="brand-link inline-flex min-h-11 items-center">
          Datenschutzerklärung
        </Link>
        .
      </p>

      {formError ? (
        <p role="alert" className="mt-4 text-sm font-semibold text-danger">
          {formError}{" "}
          <a href={site.phoneHref} className="underline">
            {site.phoneDisplay}
          </a>
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className={buttonClasses("primary", "mt-6 w-full sm:w-auto")}
      >
        {status === "submitting" ? "Wird gesendet…" : "Anfrage senden"}
      </button>
    </form>
  );
}
