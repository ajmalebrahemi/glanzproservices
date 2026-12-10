import { describe, expect, it } from "vitest";
import { POST } from "@/app/api/angebot/route";

function payload() {
  return {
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
    website: "",
    startedAt: Date.now() - 5000,
  };
}

describe("POST /api/angebot", () => {
  it("does not confirm a request when SMTP is not configured", async () => {
    delete process.env.SMTP_HOST;
    delete process.env.SMTP_PORT;
    delete process.env.SMTP_USER;
    delete process.env.SMTP_PASSWORD;
    delete process.env.QUOTE_FROM_EMAIL;
    delete process.env.QUOTE_TO_EMAIL;

    const response = await POST(
      new Request("http://localhost:3000/api/angebot", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          accept: "application/json",
          origin: "http://localhost:3000",
        },
        body: JSON.stringify(payload()),
      }),
    );
    const body = (await response.json()) as { ok: boolean; message?: string };

    expect(response.status).toBe(503);
    expect(body.ok).toBe(false);
    expect(body.message).toBeTruthy();
  });

  it("rejects an oversized or uploaded body", async () => {
    const headers = {
      accept: "application/json",
      origin: "http://localhost:3000",
      "x-forwarded-for": "203.0.113.10",
    };
    const oversized = await POST(
      new Request("http://localhost:3000/api/angebot", {
        method: "POST",
        headers: { ...headers, "content-type": "application/json", "content-length": "20000" },
        body: "{}",
      }),
    );
    const upload = await POST(
      new Request("http://localhost:3000/api/angebot", {
        method: "POST",
        headers: { ...headers, "content-type": "multipart/form-data; boundary=x" },
        body: "x",
      }),
    );

    expect(oversized.status).toBe(413);
    expect(upload.status).toBe(415);
    const uploadBody = (await upload.json()) as { message: string };
    expect(uploadBody.message).not.toMatch(/smtp|password|stack/i);
  });

  it("rejects a cross-site post before delivery", async () => {
    const response = await POST(
      new Request("http://localhost:3000/api/angebot", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          accept: "application/json",
          origin: "https://evil.example",
        },
        body: JSON.stringify(payload()),
      }),
    );
    const body = (await response.json()) as { ok: boolean };

    expect(response.status).toBe(403);
    expect(body.ok).toBe(false);
  });
});
