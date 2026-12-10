import { describe, expect, it } from "vitest";
import { nextSlideshowOffset } from "@/lib/review-slideshow";

describe("review slideshow", () => {
  it("advances one card and returns to the start at the end", () => {
    expect(nextSlideshowOffset(0, 300, 900, 320)).toBe(320);
    expect(nextSlideshowOffset(600, 300, 900, 320)).toBe(0);
  });

  it("stays still when every card is already visible", () => {
    expect(nextSlideshowOffset(0, 900, 900, 320)).toBeNull();
    expect(nextSlideshowOffset(0, 300, 900, 0)).toBeNull();
  });
});
