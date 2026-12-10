import { AboutSection } from "@/components/home/AboutSection";
import { AreaSection } from "@/components/home/AreaSection";
import { Gallery } from "@/components/home/Gallery";
import { Hero } from "@/components/home/Hero";
import { QuoteSection } from "@/components/home/QuoteSection";
import { Testimonials } from "@/components/home/Testimonials";
import { TrustSection } from "@/components/home/TrustSection";
import { ServiceGrid } from "@/components/services/ServiceGrid";
import { Container } from "@/components/ui/Container";
import { areas } from "@/content/areas";
import { site } from "@/content/site";
import { JsonLdScript } from "@/components/seo/JsonLd";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "GlanzProServices · Gebäudereinigung in Hagen",
  description:
    "Reinigungsfirma in Hagen für Haushalte, Büros und Gewerbe. GlanzProServices, Telefon 01590 7986729 oder kostenloses Angebot.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLdScript
        data={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "@id": `${site.url}/#business`,
          areaServed: areas.map((area) => ({
            "@type": "City",
            name: area.name,
          })),
        }}
      />
      <Hero />
      <TrustSection />
      <section aria-labelledby="leistungen-heading" className="border-b border-line">
        <Container className="py-16 sm:py-20">
          <h2
            id="leistungen-heading"
            className="font-display text-3xl font-medium tracking-tight text-navy-950 sm:text-4xl"
          >
            Dienstleistungen
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            Elf Arbeiten für Haushalte und Betriebe. Den Umfang klären wir im
            kostenlosen Angebot.
          </p>
          <div className="mt-10">
            <ServiceGrid />
          </div>
        </Container>
      </section>
      <AboutSection />
      <Gallery />
      <Testimonials />
      <AreaSection />
      <QuoteSection />
    </>
  );
}
