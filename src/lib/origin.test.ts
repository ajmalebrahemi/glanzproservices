import { describe, expect, it } from "vitest";
import { isAllowedSubmissionOrigin } from "@/lib/origin";

function request(url: string, headers: Record<string, string>) {
  return new Request(url, { headers });
}

describe("submission origin", () => {
  it("accepts the site and local development, and rejects a foreign page", () => {
    expect(
      isAllowedSubmissionOrigin(
        request("https://www.glanzproservices.de/api/angebot", {
          origin: "https://www.glanzproservices.de",
          host: "www.glanzproservices.de",
        }),
      ),
    ).toBe(true);

    expect(
      isAllowedSubmissionOrigin(
        request("http://localhost:3000/api/angebot", {
          origin: "http://localhost:3000",
        }),
      ),
    ).toBe(true);

    expect(
      isAllowedSubmissionOrigin(
        request("https://www.glanzproservices.de/api/angebot", {
          origin: "https://evil.example",
          host: "www.glanzproservices.de",
        }),
      ),
    ).toBe(false);

    expect(
      isAllowedSubmissionOrigin(request("https://www.glanzproservices.de/api/angebot", {})),
    ).toBe(false);
  });
});
