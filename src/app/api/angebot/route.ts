import { processInquiry } from "@/lib/inquiry";
import { sendQuoteEmail } from "@/lib/mail";
import { isAllowedSubmissionOrigin } from "@/lib/origin";
import { submissionAttemptLimit } from "@/lib/rate-limit";

const MAX_BODY_BYTES = 10_000;

const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character] ?? character;
  });
}

function jsonResult(body: unknown, status: number) {
  return new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
}

function htmlResult(title: string, message: string, status: number) {
  const document = `<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(title)}</title><body style="font-family:sans-serif;line-height:1.5;max-width:40rem;margin:3rem auto;padding:0 1.25rem"><h1>${escapeHtml(title)}</h1><p>${escapeHtml(message)}</p><p><a href="/angebot">Zurück zur Anfrage</a></p></body></html>`;
  return new Response(document, {
    status,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

async function readLimitedText(request: Request) {
  const declared = Number(request.headers.get("content-length") ?? "");
  if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) {
    return { ok: false as const, error: "large" as const };
  }
  if (!request.body) {
    return { ok: true as const, text: "" };
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }
    total += value.byteLength;
    if (total > MAX_BODY_BYTES) {
      await reader.cancel();
      return { ok: false as const, error: "large" as const };
    }
    chunks.push(value);
  }

  const body = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return { ok: true as const, text: new TextDecoder().decode(body) };
}

type Payload =
  | { data: unknown; json: boolean }
  | { error: "large" | "type" | "invalid" };

async function readPayload(request: Request): Promise<Payload> {
  const type = request.headers.get("content-type") ?? "";
  if (type.includes("multipart/form-data")) {
    return { error: "type" };
  }

  const limited = await readLimitedText(request);
  if (!limited.ok) {
    return { error: limited.error };
  }

  if (type.includes("application/json")) {
    try {
      return { data: JSON.parse(limited.text) as unknown, json: true };
    } catch {
      return { error: "invalid" };
    }
  }

  if (type.includes("application/x-www-form-urlencoded")) {
    const data: Record<string, string> = {};
    for (const [key, value] of new URLSearchParams(limited.text)) {
      data[key] = value;
    }
    return { data, json: false };
  }

  return { error: "invalid" };
}

export async function POST(request: Request) {
  const wantsJson = (request.headers.get("accept") ?? "").includes("application/json");

  if (!isAllowedSubmissionOrigin(request)) {
    const message = "Die Anfrage konnte nicht gesendet werden.";
    return wantsJson
      ? jsonResult({ ok: false, message }, 403)
      : htmlResult("Anfrage nicht gesendet", message, 403);
  }

  const ip = (request.headers.get("x-forwarded-for") ?? "unknown")
    .split(",")[0]
    ?.trim()
    .slice(0, 64) || "unknown";

  if (!submissionAttemptLimit.allow(ip, Date.now())) {
    const message =
      "Es wurden zu viele Anfragen gesendet. Bitte versuchen Sie es später erneut oder rufen Sie uns an.";
    return wantsJson
      ? jsonResult({ ok: false, message }, 429)
      : htmlResult("Anfrage nicht gesendet", message, 429);
  }

  const payload = await readPayload(request);
  if ("error" in payload) {
    const message =
      payload.error === "large"
        ? "Die Anfrage ist zu lang."
        : payload.error === "type"
          ? "Diese Art von Anfrage wird nicht angenommen."
          : "Die Anfrage konnte nicht gelesen werden.";
    const status = payload.error === "large" ? 413 : payload.error === "type" ? 415 : 400;
    return wantsJson
      ? jsonResult({ ok: false, message }, status)
      : htmlResult("Anfrage nicht gesendet", message, status);
  }

  const result = await processInquiry(
    payload.data,
    {
      ip,
      now: Date.now(),
      requireStartedAt: payload.json,
    },
    sendQuoteEmail,
  );

  if (result.ok) {
    const message =
      "Ihre Anfrage ist angekommen. Wir melden uns über den von Ihnen gewählten Weg.";
    return wantsJson
      ? jsonResult({ ok: true }, 200)
      : htmlResult("Anfrage gesendet", message, 200);
  }

  const body = {
    ok: false as const,
    message: result.message,
    fieldErrors: result.fieldErrors ?? {},
  };

  return wantsJson
    ? jsonResult(body, result.status)
    : htmlResult("Anfrage nicht gesendet", result.message, result.status);
}
