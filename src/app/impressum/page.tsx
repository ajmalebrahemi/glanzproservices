import { site } from "@/content/site";
import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Impressum",
  description:
    "Bestätigte Anbieterangaben von GlanzProServices. Fehlende Pflichtangaben sind gekennzeichnet und noch nicht geprüft.",
  path: "/impressum",
  index: false,
});

const missing = [
  "E-Mail-Adresse für die schnelle elektronische Kontaktaufnahme",
  "Rechtsform, falls GlanzProServices eine Gesellschaft ist",
  "Registergericht und Registernummer, falls ein Registereintrag besteht",
  "Umsatzsteuer-Identifikationsnummer, falls eine vergeben ist",
  "Berufsrechtliche Angaben, falls sie für diese Tätigkeit erforderlich sind",
  "Erklärung zur Teilnahme an einer Verbraucherstreitbeilegung",
] as const;

export default function ImprintPage() {
  return (
    <>
      <PageIntro
        eyebrow="Rechtliches"
        title="Impressum"
        crumbs={[
          { name: "Startseite", path: "/" },
          { name: "Impressum", path: "/impressum" },
        ]}
      >
        <p>
          Hier stehen die bestätigten Anbieterangaben. Der Text ist noch nicht
          rechtlich freigegeben und ersetzt keine Prüfung nach dem Digitale-Dienste-Gesetz.
        </p>
      </PageIntro>
      <Container className="max-w-3xl space-y-12 py-16 text-lg leading-relaxed sm:py-20">
        <section aria-labelledby="anbieter-heading">
          <h2 id="anbieter-heading" className="font-display text-3xl font-medium text-navy-950">
            Anbieter
          </h2>
          <dl className="mt-6 space-y-6">
            <div>
              <dt className="eyebrow">Name</dt>
              <dd className="mt-1">{site.name}</dd>
            </div>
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
                <br />
                {site.country}
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Telefon</dt>
              <dd className="mt-1">
                <a href={site.phoneHref} className="inline-flex min-h-11 items-center hover:underline">
                  {site.phoneDisplay}
                </a>
              </dd>
            </div>
          </dl>
        </section>
        <section aria-labelledby="offen-heading" className="border border-line bg-white p-6">
          <h2 id="offen-heading" className="font-display text-3xl font-medium text-navy-950">
            Vor dem Start zu ergänzen
          </h2>
          <p className="mt-4 text-muted">
            Diese Punkte sind nicht hinterlegt. Sie müssen vom Inhaber oder einer
            rechtskundigen Person ergänzt werden, bevor die Website öffentlich
            betrieben wird.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
            {missing.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </Container>
    </>
  );
}
