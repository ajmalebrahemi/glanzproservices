import { site } from "@/content/site";
import { PageIntro } from "@/components/layout/PageIntro";
import { QuoteSection } from "@/components/home/QuoteSection";
import { Container } from "@/components/ui/Container";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Über uns",
  description:
    "GlanzProServices ist das Reinigungsunternehmen von Rahimullah Aryoubi in Hagen. Für Privathaushalte und Unternehmen.",
  path: "/ueber-uns",
});

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow={site.city}
        title="Über uns"
        crumbs={[
          { name: "Startseite", path: "/" },
          { name: "Über uns", path: "/ueber-uns" },
        ]}
      >
        <p>
          {site.name} ist das Reinigungsunternehmen von {site.owner}. Der Sitz
          ist {site.street} in {site.postalCode} {site.city}.
        </p>
      </PageIntro>
      <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-2">
        <div className="max-w-xl text-lg leading-relaxed text-muted">
          <p>
            Wir arbeiten für Privathaushalte, Büros, Geschäfte und weitere
            Gewerbekunden. {site.slogan}
          </p>
          <p className="mt-4">
            Weitere Angaben zu Werdegang, Qualifikationen oder Betriebsgröße
            veröffentlichen wir erst, wenn sie bestätigt sind.
          </p>
        </div>
        <dl className="space-y-6 text-lg">
          <div>
            <dt className="eyebrow">Inhaber</dt>
            <dd className="mt-1">{site.owner}</dd>
          </div>
          <div>
            <dt className="eyebrow">Anschrift</dt>
            <dd className="mt-1">
              {site.street}
              <br />
              {site.postalCode} {site.city}
            </dd>
          </div>
          <div>
            <dt className="eyebrow">Telefon</dt>
            <dd className="mt-1">
              <a href={site.phoneHref} className="font-semibold text-navy-950">
                {site.phoneDisplay}
              </a>
            </dd>
          </div>
          <div>
            <dt className="eyebrow">Zeiten</dt>
            <dd className="mt-1">
              {site.hoursDays} {site.hoursTime}
              <br />
              {site.closedDays}: {site.closedTime}
            </dd>
          </div>
        </dl>
      </Container>
      <QuoteSection />
    </>
  );
}
