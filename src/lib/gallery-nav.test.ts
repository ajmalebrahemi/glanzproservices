import { describe, expect, it } from "vitest";
import { stepIndex } from "@/lib/gallery-nav";

describe("gallery keyboard index", () => {
  it("wraps forward and backward", () => {
    expect(stepIndex(0, -1, 6)).toBe(5);
    expect(stepIndex(5, 1, 6)).toBe(0);
    expect(stepIndex(2, 1, 6)).toBe(3);
  });
});
