/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import type { Review } from "@/content/reviews";
import { ReviewCarousel } from "@/components/home/ReviewCarousel";

const longQuote = `${"Die Reinigung war gründlich und ruhig. ".repeat(8)}Alles war fertig.`;

const review: Review = {
  id: "1",
  quote: longQuote,
  name: "Familie Berger",
  detail: "Hagen",
  rating: 5,
  reviewedAt: "2025-12-01",
  source: "manual-verified",
  verifiedAt: "2026-03-01",
};

describe("review carousel", () => {
  afterEach(() => {
    cleanup();
  });

  it("shows the rating and expands a long review", () => {
    render(<ReviewCarousel items={[review]} />);

    expect(screen.getByRole("heading", { name: "Familie Berger" })).toBeTruthy();
    expect(screen.getByText("FB")).toBeTruthy();
    expect(screen.getByText("5 von 5 Sternen, geprüft")).toBeTruthy();
    expect(screen.getByText(/Hagen/)).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Mehr lesen" }));
    expect(screen.getByRole("button", { name: "Weniger anzeigen" })).toBeTruthy();
    expect(screen.getByText(longQuote)).toBeTruthy();
  });

  it("leaves a short review closed", () => {
    render(
      <ReviewCarousel
        items={[{ ...review, id: "2", quote: "Pünktlich und sorgfältig." }]}
      />,
    );

    expect(screen.queryByRole("button", { name: "Mehr lesen" })).toBeNull();
  });

  it("marks a sample card as an example", () => {
    render(<ReviewCarousel items={[{ ...review, source: "sample" }]} />);

    expect(screen.getByText("Beispiel")).toBeTruthy();
    expect(screen.getByText("5 von 5 Sternen, Beispiel")).toBeTruthy();
    expect(screen.queryByText("5 von 5 Sternen, geprüft")).toBeNull();
  });
});
