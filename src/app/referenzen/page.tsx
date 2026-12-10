import { reviews } from "@/content/reviews";
import { verifiedReviews } from "@/lib/reviews";
import { TestimonialList } from "@/components/home/Testimonials";
import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Referenzen",
  description:
    "Kundenstimmen und Projektfotos von GlanzProServices werden veröffentlicht, sobald sie geprüft und freigegeben sind.",
  path: "/referenzen",
});

export default function ReferencesPage() {
  const published = verifiedReviews(reviews);
  const hasReviews = published.length > 0;

  return (
    <>
      <PageIntro
        eyebrow="GlanzProServices"
        title="Referenzen"
        crumbs={[
          { name: "Startseite", path: "/" },
          { name: "Referenzen", path: "/referenzen" },
        ]}
      >
        <p>
          Hier erscheinen nur geprüfte Kundenstimmen und Auftragsbilder, für
          die eine Freigabe vorliegt.
        </p>
      </PageIntro>
      {hasReviews ? (
        <TestimonialList items={published} />
      ) : (
        <Container className="py-16 sm:py-20">
          <p className="max-w-2xl text-lg leading-relaxed text-muted">
            Zurzeit liegen keine veröffentlichten Bewertungen oder
            Projektfotos vor. Beispielbilder an anderer Stelle auf der Website
            sind lizenzierte Aufnahmen und keine Referenzen von GlanzProServices.
          </p>
        </Container>
      )}
    </>
  );
}
