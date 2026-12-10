import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";

const facts = [
  {
    title: "Inhaber",
    text: site.owner,
  },
  {
    title: "Standort",
    text: `${site.street}, ${site.postalCode} ${site.city}`,
  },
  {
    title: "Erreichbar",
    text: `${site.hoursDays}, ${site.hoursTime}. ${site.closedDays} geschlossen.`,
  },
  {
    title: "Angebot",
    text: "Die Anfrage für ein kostenloses Angebot ist über das Formular, telefonisch oder per WhatsApp möglich.",
  },
] as const;

export function TrustSection() {
  return (
    <section aria-labelledby="vertrauen-heading" className="border-b border-line">
      <Container className="py-16 sm:py-20">
        <h2
          id="vertrauen-heading"
          className="max-w-2xl font-display text-3xl font-medium tracking-tight text-navy-950 sm:text-4xl"
        >
          Was feststeht
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          {site.name} sitzt in {site.city} und arbeitet für Privathaushalte,
          Büros, Geschäfte und weitere Gewerbekunden.
        </p>
        <ul className="mt-10 grid gap-px bg-line sm:grid-cols-2 xl:grid-cols-4">
          {facts.map((fact) => (
            <li key={fact.title} className="bg-white px-1 py-8 sm:px-6">
              <h3 className="eyebrow">{fact.title}</h3>
              <p className="mt-3 text-lg leading-relaxed text-navy-950">{fact.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
