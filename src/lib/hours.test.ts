import { describe, expect, it } from "vitest";
import { isOpenAt } from "@/lib/hours";

describe("business hours in Europe/Berlin", () => {
  it("is open Monday at 08:00 and closed at 07:59 and 18:00", () => {
    expect(isOpenAt(new Date("2026-01-05T07:00:00.000Z"))).toBe(true);
    expect(isOpenAt(new Date("2026-01-05T06:59:00.000Z"))).toBe(false);
    expect(isOpenAt(new Date("2026-01-05T16:59:00.000Z"))).toBe(true);
    expect(isOpenAt(new Date("2026-01-05T17:00:00.000Z"))).toBe(false);
  });

  it("is closed on Sunday in winter and summer time", () => {
    expect(isOpenAt(new Date("2026-01-04T11:00:00.000Z"))).toBe(false);
    expect(isOpenAt(new Date("2026-07-05T10:00:00.000Z"))).toBe(false);
  });

  it("uses the Berlin clock during daylight saving time", () => {
    expect(isOpenAt(new Date("2026-07-06T06:00:00.000Z"))).toBe(true);
    expect(isOpenAt(new Date("2026-07-06T04:00:00.000Z"))).toBe(false);
  });
});
