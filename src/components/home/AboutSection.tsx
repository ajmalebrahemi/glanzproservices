import Link from "next/link";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";

export function AboutSection() {
  return (
    <section aria-labelledby="ueber-uns-heading" className="border-b border-line">
      <Container className="grid gap-8 py-16 sm:py-20 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <p className="eyebrow">Über uns</p>
          <h2
            id="ueber-uns-heading"
            className="mt-3 font-display text-3xl font-medium tracking-tight text-navy-950 sm:text-4xl"
          >
            {site.name} in {site.city}
          </h2>
        </div>
        <div className="lg:col-span-8">
          <p className="max-w-2xl text-lg leading-relaxed text-muted">
            {site.name} ist das Reinigungsunternehmen von {site.owner} in{" "}
            {site.city}. Wir übernehmen Reinigungs- und Servicearbeiten für
            Privathaushalte und Unternehmen. {site.slogan}
          </p>
          <p className="mt-4 text-lg text-navy-950">Inhaber: {site.owner}</p>
          <Link
            href="/ueber-uns"
            className="brand-link mt-6 inline-flex min-h-11 items-center"
          >
            Mehr über uns
          </Link>
        </div>
      </Container>
    </section>
  );
}
