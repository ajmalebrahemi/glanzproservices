import type { Review } from "@/content/reviews";

const PREVIEW_LENGTH = 160;

const RELATIVE_UNITS = [
  ["year", 60 * 60 * 24 * 365],
  ["month", 60 * 60 * 24 * 30],
  ["week", 60 * 60 * 24 * 7],
  ["day", 60 * 60 * 24],
  ["hour", 60 * 60],
  ["minute", 60],
] as const;

function hasReviewFields(review: Review): boolean {
  if (review.source !== "manual-verified" && review.source !== "sample") {
    return false;
  }
  if (!review.id.trim() || !review.quote.trim() || !review.name.trim()) {
    return false;
  }
  if (!Number.isInteger(review.rating) || review.rating < 1 || review.rating > 5) {
    return false;
  }
  if (!Number.isFinite(Date.parse(review.reviewedAt))) {
    return false;
  }
  if (review.source === "manual-verified" && !Number.isFinite(Date.parse(review.verifiedAt))) {
    return false;
  }
  return true;
}

/**
 * Checked reviews are the only ones that count as customer references.
 * Sample entries are layout data and stay out of this list.
 */
export function verifiedReviews(items: readonly Review[]): readonly Review[] {
  return items.filter((review) => review.source === "manual-verified" && hasReviewFields(review));
}

/**
 * Homepage cards may include labelled sample entries.
 * A sample is never treated as a checked customer review.
 */
export function displayReviews(items: readonly Review[]): readonly Review[] {
  return items.filter(hasReviewFields);
}

export function reviewsIncludeSamples(items: readonly Review[]): boolean {
  return items.some((review) => review.source === "sample");
}

export function averageRating(items: readonly Review[]): number | null {
  if (items.length === 0) {
    return null;
  }
  const sum = items.reduce((total, review) => total + review.rating, 0);
  return Math.round((sum / items.length) * 10) / 10;
}

export function ratingSummary(items: readonly Review[]): string | null {
  const average = averageRating(items);
  if (average === null) {
    return null;
  }
  const score = average.toLocaleString("de-DE", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
  const sample = reviewsIncludeSamples(items);
  const voices = sample
    ? items.length === 1
      ? "Beispielstimme"
      : "Beispielstimmen"
    : items.length === 1
      ? "geprüfte Stimme"
      : "geprüfte Stimmen";
  return `${score} von 5 · ${items.length} ${voices}`;
}

export function reviewInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter((part) => part.length > 0);
  if (parts.length === 0) {
    return "";
  }
  const first = parts[0]?.[0] ?? "";
  const second =
    parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : (parts[0]?.[1] ?? "");
  return `${first}${second}`.toLocaleUpperCase("de-DE");
}

export function reviewNeedsToggle(quote: string): boolean {
  return quote.trim().length > PREVIEW_LENGTH;
}

export function absoluteReviewLabel(iso: string): string | null {
  const then = Date.parse(iso);
  if (!Number.isFinite(then)) {
    return null;
  }
  return new Intl.DateTimeFormat("de-DE", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(then);
}

export function relativeReviewLabel(iso: string, now: number): string | null {
  const then = Date.parse(iso);
  if (!Number.isFinite(then) || !Number.isFinite(now)) {
    return null;
  }
  const seconds = (then - now) / 1000;
  if (Math.abs(seconds) < 45) {
    return "gerade eben";
  }
  const format = new Intl.RelativeTimeFormat("de", { numeric: "always" });
  for (const [unit, size] of RELATIVE_UNITS) {
    if (Math.abs(seconds) >= size || unit === "minute") {
      const amount = Math.round(seconds / size);
      if (!Number.isFinite(amount)) {
        return null;
      }
      return format.format(amount, unit);
    }
  }
  return null;
}
