import { describe, expect, it } from "vitest";
import type { Review } from "@/content/reviews";
import {
  absoluteReviewLabel,
  averageRating,
  displayReviews,
  ratingSummary,
  relativeReviewLabel,
  reviewInitials,
  reviewNeedsToggle,
  verifiedReviews,
} from "@/lib/reviews";

const checked: Review = {
  id: "1",
  quote: "Zuverlässig und pünktlich.",
  name: "Familie Berger",
  rating: 5,
  reviewedAt: "2025-12-11",
  source: "manual-verified",
  verifiedAt: "2026-03-01",
};

describe("verified reviews", () => {
  it("keeps a manually checked review and drops anything else", () => {
    const invented = {
      id: "2",
      quote: "Beste Reinigung der Stadt.",
      name: "Anonym",
      rating: 5,
      reviewedAt: "2026-03-01",
      source: "generated",
      verifiedAt: "2026-03-01",
    } as unknown as Review;

    const unrated = {
      ...checked,
      id: "3",
      rating: 6,
    } as Review;

    const undated = {
      ...checked,
      id: "4",
      reviewedAt: "gestern",
    };

    const sample: Review = { ...checked, id: "5", source: "sample" };

    expect(verifiedReviews([checked, invented, unrated, undated, sample]).map((review) => review.id)).toEqual([
      "1",
    ]);
    expect(displayReviews([checked, sample, invented]).map((review) => review.id)).toEqual(["1", "5"]);
    expect(verifiedReviews([])).toEqual([]);
  });

  it("summarises the published ratings in German", () => {
    const second: Review = { ...checked, id: "2", rating: 4 };
    expect(averageRating([])).toBeNull();
    expect(averageRating([checked, second])).toBe(4.5);
    expect(ratingSummary([checked])).toBe("5,0 von 5 · 1 geprüfte Stimme");
    expect(ratingSummary([checked, second])).toBe("4,5 von 5 · 2 geprüfte Stimmen");
    expect(ratingSummary([{ ...checked, source: "sample" }])).toBe("5,0 von 5 · 1 Beispielstimme");
  });

  it("builds initials, dates, and the read-more threshold", () => {
    expect(reviewInitials("Familie Berger")).toBe("FB");
    expect(reviewInitials("Anna")).toBe("AN");
    expect(reviewNeedsToggle("Kurz.")).toBe(false);
    expect(reviewNeedsToggle("Wort ".repeat(40))).toBe(true);

    const now = Date.parse("2026-12-11T12:00:00Z");
    expect(relativeReviewLabel("2025-12-11T12:00:00Z", now)).toBe("vor 1 Jahr");
    expect(relativeReviewLabel("2026-12-11T12:00:00Z", now)).toBe("gerade eben");
    expect(absoluteReviewLabel("2025-12-11")).toBe("11. Dezember 2025");
    expect(absoluteReviewLabel("kein-datum")).toBeNull();
    expect(relativeReviewLabel("2025-12-11", Number.NaN)).toBeNull();
  });
});
