import Link from "next/link";
import { MapPin } from "lucide-react";
import { areas } from "@/content/areas";
import { site } from "@/content/site";

export function LocationMap({
  headingId = "gebiet-heading",
}: {
  headingId?: string;
}) {
  return (
    <div className="overflow-hidden rounded-[1.75rem] bg-white shadow-[0_24px_60px_-32px_rgba(16,30,48,0.45)] ring-1 ring-line lg:grid lg:min-h-[34rem] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
      <div className="flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-14 lg:px-12">
        <h2
          id={headingId}
          className="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-navy-950 sm:text-5xl"
        >
          Einsatzgebiet
          <span className="mt-1 block">rund um {site.city}</span>
        </h2>
        <p className="mt-4 max-w-sm text-base leading-relaxed text-muted">
          Sitz in {site.street}, {site.postalCode} {site.city}. Dortmund,
          Iserlohn und Schwerte gehören dazu. {site.radiusNote}
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-1">
          {areas.map((area) => (
            <li key={area.slug}>
              <Link
                href={`/einsatzgebiet#${area.slug}`}
                className="group inline-flex min-h-11 items-center gap-2.5 text-navy-950"
              >
                <MapPin
                  aria-hidden="true"
                  className="size-5 shrink-0 fill-lime text-navy-950"
                  strokeWidth={1.75}
                />
                <span className="font-medium underline-offset-4 group-hover:underline">
                  {area.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <a
          href={site.mapsUrl}
          className="brand-link mt-6 inline-flex min-h-11 items-center self-start"
          target="_blank"
          rel="noopener noreferrer"
        >
          Route in Google Maps planen
        </a>
      </div>
      <div className="relative min-h-[22rem] bg-paper sm:min-h-[28rem] lg:min-h-full">
        <iframe
          title={`Karte: ${site.brand}, ${site.street}, ${site.postalCode} ${site.city}`}
          src={site.mapsEmbedUrl}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </div>
  );
}
