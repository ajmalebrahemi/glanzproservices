/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { QuoteForm } from "@/components/quote/QuoteForm";

vi.mock("next/link", () => ({
  default: ({ href, children }: { href: string; children: ReactNode }) => (
    <a href={href}>{children}</a>
  ),
}));

function fillValidRequest() {
  fireEvent.change(screen.getByLabelText(/^Vollständiger Name/), {
    target: { value: "Anna Beispiel" },
  });
  fireEvent.change(screen.getByLabelText(/^E-Mail-Adresse/), {
    target: { value: "anna@example.com" },
  });
  fireEvent.change(screen.getByLabelText(/^Telefonnummer/), {
    target: { value: "01590 7986729" },
  });
  fireEvent.click(screen.getByRole("radio", { name: "Privat" }));
  fireEvent.change(screen.getByLabelText(/^Gewünschte Leistung/), {
    target: { value: "winterdienst" },
  });
  fireEvent.change(screen.getByLabelText(/^Adresse oder Postleitzahl/), {
    target: { value: "58095 Hagen" },
  });
  fireEvent.click(screen.getByRole("radio", { name: "Telefon" }));
}

describe("quotation form", () => {
  beforeEach(() => {
    vi.unstubAllGlobals();
  });

  afterEach(() => {
    cleanup();
  });

  it("shows German validation and does not submit an empty form", () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    render(<QuoteForm />);

    fireEvent.click(screen.getByRole("button", { name: "Anfrage senden" }));

    expect(screen.getByText("Bitte geben Sie Ihren Namen ein.")).toBeTruthy();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(screen.queryByRole("heading", { name: "Anfrage gesendet" })).toBeNull();
  });

  it("shows a confirmation only when the server accepts the inquiry", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => ({
        ok: true,
        json: async () => ({ ok: true }),
      })),
    );
    render(<QuoteForm />);
    fillValidRequest();
    fireEvent.click(screen.getByRole("button", { name: "Anfrage senden" }));

    expect(await screen.findByRole("heading", { name: "Anfrage gesendet" })).toBeTruthy();
  });

  it("keeps the form in place when the server rejects the inquiry", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => ({
        ok: true,
        json: async () => ({
          ok: false,
          message: "Die Anfrage kann gerade nicht zugestellt werden.",
        }),
      })),
    );
    render(<QuoteForm />);
    fillValidRequest();
    fireEvent.click(screen.getByRole("button", { name: "Anfrage senden" }));

    expect(
      await screen.findByText(/Die Anfrage kann gerade nicht zugestellt werden/),
    ).toBeTruthy();
    expect(screen.queryByRole("heading", { name: "Anfrage gesendet" })).toBeNull();
    expect(screen.getByRole("button", { name: "Anfrage senden" })).toBeTruthy();
  });

  it("does not confirm the inquiry when the request cannot be sent", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        throw new Error("offline");
      }),
    );
    render(<QuoteForm />);
    fillValidRequest();
    fireEvent.click(screen.getByRole("button", { name: "Anfrage senden" }));

    expect(await screen.findByRole("alert")).toBeTruthy();
    expect(screen.queryByRole("heading", { name: "Anfrage gesendet" })).toBeNull();
  });
});
