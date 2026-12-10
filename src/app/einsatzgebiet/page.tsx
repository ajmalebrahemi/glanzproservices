import Link from "next/link";
import { areas } from "@/content/areas";
import { getService } from "@/content/services";
import { site } from "@/content/site";
import { LocationMap } from "@/components/home/LocationMap";
import { PageIntro } from "@/components/layout/PageIntro";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { JsonLdScript } from "@/components/seo/JsonLd";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Einsatzgebiet",
  description:
    "GlanzProServices sitzt in Hagen und arbeitet in Dortmund, Iserlohn, Schwerte und der Umgebung. Bis 70 km nur nach Absprache.",
  path: "/einsatzgebiet",
});

export default function AreaPage() {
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
      <PageIntro
        eyebrow="Von Hagen aus"
        title="Einsatzgebiet"
        crumbs={[
          { name: "Startseite", path: "/" },
          { name: "Einsatzgebiet", path: "/einsatzgebiet" },
        ]}
      >
        <p>
          {site.name} hat einen Standort: {site.street}, {site.postalCode}{" "}
          {site.city}. Dortmund, Iserlohn und Schwerte gehören zum Einsatzgebiet.
          Einen zweiten Sitz gibt es dort nicht. {site.radiusNote}
        </p>
      </PageIntro>
      <Container className="py-16 sm:py-20">
        <LocationMap headingId="karte-heading" />
      </Container>
      <Container className="max-w-3xl pb-16 sm:pb-20">
        {areas.map((area) => (
          <section
            key={area.slug}
            id={area.slug}
            aria-labelledby={`${area.slug}-heading`}
            className="scroll-mt-24 border-b border-line py-10 first:pt-0"
          >
            <h2
              id={`${area.slug}-heading`}
              className="font-display text-4xl font-medium text-navy-950"
            >
              {area.name}
            </h2>
            <p className="mt-3 text-sm font-semibold text-navy-950">{area.note}</p>
            {area.body.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-lg leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
            <ul className="mt-6 space-y-2">
              {area.services.map((slug) => {
                const service = getService(slug);
                if (!service) return null;
                return (
                  <li key={slug}>
                    <Link
                      href={`/leistungen/${slug}`}
                      className="brand-link"
                    >
                      {service.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
        <section aria-labelledby="umgebung-heading" className="py-10">
          <h2
            id="umgebung-heading"
            className="font-display text-4xl font-medium text-navy-950"
          >
            Weitere Orte
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Orte, die oben nicht stehen, und Wege bis 70 km prüfen wir einzeln.
            Die Entfernung allein ist keine Zusage. Sie steht erst, wenn das
            Angebot den Ort annimmt.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Nennen Sie den Ort und die Adresse. Der Sitz in der {site.street}{" "}
            ist in der Karte markiert. Weitere Orte gehören zum Einsatzgebiet,
            sind aber kein zweiter Standort.
          </p>
          <div className="mt-8">
            <Button href="/angebot">Angebot für Ihren Ort anfordern</Button>
          </div>
        </section>
      </Container>
    </>
  );
}
