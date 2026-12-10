import { ServiceGrid } from "@/components/services/ServiceGrid";
import { PageIntro } from "@/components/layout/PageIntro";
import { QuoteSection } from "@/components/home/QuoteSection";
import { Container } from "@/components/ui/Container";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { JsonLdScript } from "@/components/seo/JsonLd";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Dienstleistungen",
  description:
    "Glas- und Fensterreinigung, Grundreinigung, Büroreinigung, Unterhaltsreinigung, Treppenhaus, Gebäudereinigung, Winterdienst, Dachrinnen, Solar, kleine Reparaturen und kleine Umzüge.",
  path: "/leistungen",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLdScript
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Dienstleistungen",
          itemListElement: services.map((service, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: service.title,
            url: new URL(`/leistungen/${service.slug}`, site.url).toString(),
          })),
        }}
      />
      <PageIntro
        eyebrow="GlanzProServices"
        title="Dienstleistungen"
        crumbs={[
          { name: "Startseite", path: "/" },
          { name: "Dienstleistungen", path: "/leistungen" },
        ]}
      >
        <p>
          Diese Arbeiten bieten wir für Haushalte, Büros, Geschäfte und weitere
          Gewerbekunden an. Den Umfang klären wir im kostenlosen Angebot.
        </p>
      </PageIntro>
      <Container className="py-16 sm:py-20">
        <ServiceGrid />
      </Container>
      <QuoteSection />
    </>
  );
}
