import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/content/services";
import { serviceIcons } from "@/components/services/icons";

export function ServiceCard({ service }: { service: Service }) {
  const Icon = serviceIcons[service.icon];

  return (
    <article className="h-full border border-line bg-white">
      <Link
        href={`/leistungen/${service.slug}`}
        className="flex h-full flex-col"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
          <p
            aria-hidden="true"
            className="absolute bottom-0 left-0 bg-navy-950/90 px-3 py-2 text-xs text-paper"
          >
            Beispielbild
          </p>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <span className="inline-flex size-10 items-center justify-center rounded-xl bg-lime text-navy-950">
            <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
          </span>
          <h3 className="mt-4 font-display text-2xl font-medium text-navy-950">
            {service.title}
          </h3>
          <p className="mt-3 flex-1 text-base leading-relaxed text-muted">
            {service.summary}
          </p>
          <span className="brand-link mt-6 inline-flex min-h-11 items-center">
            Mehr zur Leistung
          </span>
        </div>
      </Link>
    </article>
  );
}
