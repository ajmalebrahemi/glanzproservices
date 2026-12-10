import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { areas } from "@/content/areas";
import { servicePages } from "@/content/service-pages";
import { getService, services, type Service } from "@/content/services";
import { site } from "@/content/site";
import { QuoteSection } from "@/components/home/QuoteSection";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLdScript } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { createMetadata } from "@/lib/seo";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    return {};
  }

  const copy = servicePages[service.slug];

  return createMetadata({
    title: copy.metaTitle,
    description: copy.metaDescription,
    path: `/leistungen/${service.slug}`,
  });
}

function ServiceFallback() {
  return (
    <div className="grid lg:grid-cols-2" aria-hidden="true">
      <div className="order-2 min-h-72 bg-line sm:min-h-96 lg:order-1 lg:min-h-[32rem]" />
      <div className="order-1 min-h-72 sm:min-h-96 lg:order-2" />
    </div>
  );
}

function relatedServices(slug: Service["slug"]) {
  return servicePages[slug].related.map((related) => getService(related));
}

async function ServiceArticle({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  const copy = servicePages[service.slug];
  const pageUrl = new URL(`/leistungen/${service.slug}`, site.url).toString();
  const related = relatedServices(service.slug).filter(
    (item): item is Service => item !== undefined,
  );

  return (
    <article>
      <JsonLdScript
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: copy.metaTitle,
          description: copy.lead,
          url: pageUrl,
          serviceType: service.title,
          provider: { "@id": `${site.url}/#business` },
          areaServed: areas.map((area) => ({
            "@type": "City",
            name: area.name,
          })),
        }}
      />
      <div className="grid lg:grid-cols-2">
        <div className="relative order-2 min-h-72 sm:min-h-96 lg:order-1 lg:min-h-[32rem]">
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <p
            aria-hidden="true"
            className="absolute bottom-0 left-0 bg-navy-950/90 px-3 py-2 text-xs text-paper"
          >
            Beispielbild, kein Kundenauftrag
          </p>
        </div>
        <div className="order-1 flex flex-col justify-center px-5 py-14 sm:px-8 lg:order-2 lg:px-12">
          <Breadcrumbs
            items={[
              { name: "Startseite", path: "/" },
              { name: "Dienstleistungen", path: "/leistungen" },
              { name: service.title, path: `/leistungen/${service.slug}` },
            ]}
          />
          <p className="eyebrow">Leistung</p>
          <h1 className="mt-4 max-w-xl font-display text-4xl font-semibold tracking-[-0.03em] text-navy-950 sm:text-5xl">
            {copy.metaTitle}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{copy.lead}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={`/angebot?leistung=${service.slug}`}>
              Kostenloses Angebot anfordern
            </Button>
            <Button href={site.phoneHref} variant="secondary">
              Jetzt anrufen
            </Button>
          </div>
        </div>
      </div>
      <Container className="max-w-3xl py-16 sm:py-20">
        <h2 className="font-display text-3xl font-medium tracking-tight text-navy-950">
          So läuft der Auftrag
        </h2>
        {copy.explanation.map((paragraph) => (
          <p key={paragraph} className="mt-4 text-lg leading-relaxed text-muted">
            {paragraph}
          </p>
        ))}
        <h2 className="mt-12 font-display text-3xl font-medium tracking-tight text-navy-950">
          Was Sie davon haben
        </h2>
        <ul className="mt-6 space-y-6">
          {copy.benefits.map((benefit) => (
            <li key={benefit.title}>
              <h3 className="text-xl font-semibold text-navy-950">{benefit.title}</h3>
              <p className="mt-2 text-lg leading-relaxed text-muted">{benefit.text}</p>
            </li>
          ))}
        </ul>
        <h2 className="mt-12 font-display text-3xl font-medium tracking-tight text-navy-950">
          Einsatz vor Ort
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-muted">{copy.local}</p>
        <p className="mt-4 text-lg leading-relaxed">
          <Link
            href="/einsatzgebiet"
            className="brand-link"
          >
            Einsatzgebiet mit Hagen, Dortmund, Iserlohn und Schwerte
          </Link>
        </p>
        <h2 className="mt-12 font-display text-3xl font-medium tracking-tight text-navy-950">
          Weitere Leistungen
        </h2>
        <ul className="mt-4 space-y-2 text-lg">
          {related.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/leistungen/${item.slug}`}
                className="brand-link"
              >
                {item.title}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/leistungen"
              className="brand-link"
            >
              Alle Dienstleistungen
            </Link>
          </li>
        </ul>
        <div className="mt-10">
          <Button href={`/angebot?leistung=${service.slug}`}>
            Angebot für {service.title} anfordern
          </Button>
        </div>
      </Container>
    </article>
  );
}

export default function ServicePage({ params }: ServicePageProps) {
  return (
    <>
      <Suspense fallback={<ServiceFallback />}>
        <ServiceArticle params={params} />
      </Suspense>
      <QuoteSection />
    </>
  );
}
