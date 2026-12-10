import Image from "next/image";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";

const heroImage = "/images/Professional Window Cleaner Above the City.png";

export function Hero() {
  return (
    <section className="relative isolate min-h-[42rem] overflow-hidden border-b border-line lg:min-h-[calc(100svh-4rem)]">
      <Image
        src={heroImage}
        alt="Beispielbild: eine Person reinigt eine Glasfassade über der Stadt. Kein Auftrag von GlanzProServices."
        fill
        priority
        sizes="100vw"
        className="object-cover object-[64%_center] max-lg:object-[70%_28%]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/55 to-transparent max-lg:bg-gradient-to-b max-lg:from-white/95 max-lg:via-white/75 max-lg:to-white/10" />
      <div className="relative z-10 flex min-h-[42rem] items-center px-5 py-16 sm:px-8 lg:min-h-[calc(100svh-4rem)] lg:px-12 xl:px-16">
        <div className="max-w-xl">
          <p className="eyebrow">
            PROFESSIONELLE REINIGUNG &amp; HAUSSERVICE
          </p>
          <h1 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight text-navy-950 sm:text-6xl">
            {site.slogan}
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-navy-800">
            Professionelle Reinigungs- und Serviceleistungen für Privathaushalte
            und Unternehmen in Hagen und Umgebung.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/angebot">Kostenloses Angebot anfordern</Button>
            <Button href={site.phoneHref} variant="secondary">
              Jetzt anrufen
            </Button>
          </div>
          <p className="mt-6 text-lg font-semibold text-navy-950">
            <a href={site.phoneHref}>{site.phoneDisplay}</a>
          </p>
        </div>
      </div>
      <p
        aria-hidden="true"
        className="absolute bottom-4 left-5 z-10 bg-navy-950/80 px-3 py-2 text-xs text-paper sm:left-8 lg:left-12"
      >
        Beispielbild, kein Kundenauftrag
      </p>
    </section>
  );
}
