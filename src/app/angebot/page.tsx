import { Suspense } from "react";
import { getService } from "@/content/services";
import { site } from "@/content/site";
import { QuoteForm } from "@/components/quote/QuoteForm";
import { PageIntro } from "@/components/layout/PageIntro";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Kostenloses Angebot",
  description:
    "Kostenloses Angebot bei GlanzProServices anfordern. Formular, Telefon 01590 7986729 oder WhatsApp.",
  path: "/angebot",
});

async function QuoteRequest({
  searchParams,
}: {
  searchParams: Promise<{ leistung?: string }>;
}) {
  const { leistung } = await searchParams;
  const service = leistung ? getService(leistung) : undefined;

  return (
    <QuoteForm key={service?.slug ?? "all"} initialService={service?.slug ?? ""} />
  );
}

export default function QuotePage({
  searchParams,
}: {
  searchParams: Promise<{ leistung?: string }>;
}) {
  return (
    <>
      <PageIntro
        eyebrow="Anfrage"
        title="Kostenloses Angebot"
        crumbs={[
          { name: "Startseite", path: "/" },
          { name: "Kostenloses Angebot", path: "/angebot" },
        ]}
      >
        <p>
          Füllen Sie das Formular aus oder erreichen Sie uns direkt.{" "}
          {site.hoursDays} sind wir von {site.hoursTime} Uhr erreichbar.
        </p>
      </PageIntro>
      <Container className="py-16 sm:py-20">
        <Suspense
          fallback={<div className="min-h-96 border border-line bg-white" aria-hidden="true" />}
        >
          <QuoteRequest searchParams={searchParams} />
        </Suspense>
        <div className="mt-12 grid gap-px bg-line sm:grid-cols-2">
          <div className="bg-paper py-8 sm:px-8 sm:py-10">
            <h2 className="font-display text-3xl font-medium text-navy-950">
              Anrufen
            </h2>
            <p className="mt-3 text-lg text-muted">{site.phoneDisplay}</p>
            <div className="mt-6">
              <Button href={site.phoneHref}>Jetzt anrufen</Button>
            </div>
          </div>
          <div className="bg-paper py-8 sm:px-8 sm:py-10">
            <h2 className="font-display text-3xl font-medium text-navy-950">
              WhatsApp
            </h2>
            <p className="mt-3 text-lg text-muted">
              Das Gespräch öffnet WhatsApp mit einer vorbereiteten Nachricht.
            </p>
            <div className="mt-6">
              <Button href={site.whatsappUrl} variant="secondary">
                WhatsApp öffnen
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
