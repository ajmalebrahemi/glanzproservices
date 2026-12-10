import { reviews, type Review } from "@/content/reviews";
import { displayReviews, ratingSummary, reviewsIncludeSamples } from "@/lib/reviews";
import { ReviewCarousel } from "@/components/home/ReviewCarousel";
import { Container } from "@/components/ui/Container";

export function TestimonialList({ items }: { items: readonly Review[] }) {
  const published = displayReviews(items);
  if (published.length === 0) {
    return null;
  }

  const summary = ratingSummary(published);
  const samples = reviewsIncludeSamples(published);

  return (
    <section aria-labelledby="stimmen-heading" className="scroll-mt-20 border-b border-line">
      <Container className="py-16 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="stimmen-heading"
            className="font-display text-3xl font-medium tracking-tight text-navy-950 sm:text-4xl"
          >
            Kundenstimmen
          </h2>
          <span className="mx-auto mt-5 block h-px w-12 bg-lime" aria-hidden="true" />
          {summary ? (
            <p className="mt-4 text-lg leading-relaxed text-muted">{summary}</p>
          ) : null}
          {samples ? (
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Beispieldaten zur Ansicht. Das sind keine Kundenbewertungen.
            </p>
          ) : null}
        </div>
        <ReviewCarousel items={published} />
      </Container>
    </section>
  );
}

export function Testimonials() {
  return <TestimonialList items={reviews} />;
}
