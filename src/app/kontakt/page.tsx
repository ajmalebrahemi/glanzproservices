import { site } from "@/content/site";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { BusinessHours } from "@/components/contact/BusinessHours";
import { LocationMap } from "@/components/home/LocationMap";
import { QuoteForm } from "@/components/quote/QuoteForm";
import { PageIntro } from "@/components/layout/PageIntro";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Kontakt",
  description:
    "GlanzProServices, Hochstraße 12, 58095 Hagen. Telefon 01590 7986729. Montag bis Samstag 08:00–18:00, Sonntag geschlossen.",
  path: "/kontakt",
});

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow={site.city}
        title="Kontakt"
        crumbs={[
          { name: "Startseite", path: "/" },
          { name: "Kontakt", path: "/kontakt" },
        ]}
      >
        <p>
          Sie erreichen {site.name} telefonisch und per WhatsApp.{" "}
          {site.hoursDays} von {site.hoursTime} Uhr. {site.closedDays} ist
          geschlossen.
        </p>
      </PageIntro>
      <section aria-labelledby="kontakt-karte-heading" className="border-b border-line">
        <Container className="py-16 sm:py-20">
          <LocationMap headingId="kontakt-karte-heading" />
        </Container>
      </section>
      <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-2">
        <address className="space-y-8 text-lg not-italic leading-relaxed">
          <div>
            <h2 className="font-display text-2xl font-medium text-navy-950">
              Adresse
            </h2>
            <p className="mt-3 text-muted">
              {site.owner}
              <br />
              {site.name}
              <br />
              {site.street}
              <br />
              {site.postalCode} {site.city}
              <br />
              {site.country}
            </p>
            <a
              href={site.mapsUrl}
              className="brand-link mt-4 inline-flex min-h-11 items-center"
              target="_blank"
              rel="noopener noreferrer"
            >
              Route in Google Maps planen
            </a>
          </div>
          <div>
            <h2 className="font-display text-2xl font-medium text-navy-950">
              Öffnungszeiten
            </h2>
            <div className="mt-3 text-muted">
              <BusinessHours />
            </div>
          </div>
        </address>
        <div>
          <h2 className="font-display text-2xl font-medium text-navy-950">
            Direkt erreichen
          </h2>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button href={site.phoneHref}>{site.phoneDisplay}</Button>
            <Button href={site.whatsappUrl} variant="secondary">
              WhatsApp
            </Button>
          </div>
          <h2 className="mt-12 font-display text-2xl font-medium text-navy-950">
            Social Media
          </h2>
          <SocialLinks />
        </div>
        <div className="lg:col-span-2">
          <QuoteForm
            heading="Schriftliche Anfrage"
            intro="Schreiben Sie uns die Leistung, den Ort und wie wir Sie erreichen sollen."
          />
        </div>
      </Container>
    </>
  );
}
