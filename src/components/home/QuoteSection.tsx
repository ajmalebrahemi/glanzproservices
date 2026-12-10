import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function QuoteSection() {
  return (
    <section className="bg-navy-950 text-paper" aria-labelledby="angebot-heading">
      <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:items-end">
        <div>
          <h2
            id="angebot-heading"
            className="font-display text-4xl font-medium tracking-tight"
          >
            Kostenloses Angebot
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-paper/80">
            Fordern Sie das kostenlose Angebot über das Formular an, rufen Sie
            an oder schreiben Sie per WhatsApp. {site.hoursDays} von{" "}
            {site.hoursTime} Uhr.
          </p>
          <address className="mt-6 text-base not-italic leading-relaxed text-paper/80">
            {site.owner}
            <br />
            {site.street}, {site.postalCode} {site.city}
          </address>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
          <Button href={site.phoneHref} variant="inverse">
            {site.phoneDisplay}
          </Button>
          <Button href={site.whatsappUrl}>WhatsApp</Button>
          <Button href="/angebot" variant="inverse">
            Zur Anfrage
          </Button>
        </div>
      </Container>
    </section>
  );
}
