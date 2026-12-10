export const services = [
  {
    slug: "glas-und-fensterreinigung",
    title: "Glas- und Fensterreinigung",
    summary: "Reinigung von Glas- und Fensterflächen an Wohn- und Geschäftsgebäuden.",
    icon: "window",
    image: "/images/hero-glass.jpg",
    imageAlt:
      "Beispielbild: Personen reinigen die Glasfassade eines Hochhauses. Kein Auftrag von GlanzProServices.",
  },
  {
    slug: "grundreinigung",
    title: "Grundreinigung",
    summary: "Intensive Reinigung, wenn die laufende Pflege nicht ausreicht.",
    icon: "sparkles",
    image: "/images/grund.jpg",
    imageAlt:
      "Beispielbild: Grundreinigung einer Wohnung. Kein Auftrag von GlanzProServices.",
  },
  {
    slug: "bueroreinigung",
    title: "Büroreinigung",
    summary: "Reinigung von Büroräumen.",
    icon: "briefcase",
    image: "/images/buero.jpg",
    imageAlt:
      "Beispielbild: ein Büro mit Arbeitsplätzen. Kein Auftrag von GlanzProServices.",
  },
  {
    slug: "unterhaltsreinigung",
    title: "Unterhaltsreinigung",
    summary: "Regelmäßige Reinigung, damit Räume gepflegt bleiben.",
    icon: "calendar",
    image: "/images/unterhalt.jpg",
    imageAlt:
      "Beispielbild: laufende Reinigung eines Wohnraums. Kein Auftrag von GlanzProServices.",
  },
  {
    slug: "treppenhausreinigung",
    title: "Treppenhausreinigung",
    summary: "Reinigung von Treppenhäusern.",
    icon: "building",
    image: "/images/treppe.jpg",
    imageAlt:
      "Beispielbild: ein Treppenhaus. Kein Auftrag von GlanzProServices.",
  },
  {
    slug: "gebaeudereinigung",
    title: "Gebäudereinigung",
    summary: "Reinigung von Gebäuden für private und gewerbliche Auftraggeber.",
    icon: "warehouse",
    image: "/images/gebaeude.jpg",
    imageAlt:
      "Beispielbild: ein modernes Gebäude. Kein Auftrag von GlanzProServices.",
  },
  {
    slug: "winterdienst",
    title: "Winterdienst",
    summary: "Winterdienst im vereinbarten Einsatzgebiet.",
    icon: "snowflake",
    image: "/images/winter.jpg",
    imageAlt:
      "Beispielbild: Schnee wird von einem Dach geräumt. Kein Auftrag von GlanzProServices.",
  },
  {
    slug: "dachrinnenreinigung",
    title: "Dachrinnenreinigung",
    summary: "Reinigung von Dachrinnen.",
    icon: "droplets",
    image: "/images/rinne.jpg",
    imageAlt:
      "Beispielbild: Regenwasser läuft aus einer Dachrinne. Kein Auftrag von GlanzProServices.",
  },
  {
    slug: "solarreinigung",
    title: "Solarreinigung",
    summary: "Reinigung von Solaranlagen.",
    icon: "sun",
    image: "/images/solar.jpg",
    imageAlt:
      "Beispielbild: Solarmodule. Kein Auftrag von GlanzProServices.",
  },
  {
    slug: "reparaturen-und-montage",
    title: "Kleine Reparaturen und Montageservice",
    summary: "Kleinere Reparatur- und Montagearbeiten.",
    icon: "wrench",
    image: "/images/montage.jpg",
    imageAlt:
      "Beispielbild: Montagearbeit mit einer Bohrmaschine. Kein Auftrag von GlanzProServices.",
  },
  {
    slug: "kleine-umzuege",
    title: "Kleine Umzüge",
    summary: "Unterstützung bei kleinen Umzügen.",
    icon: "truck",
    image: "/images/umzug.jpg",
    imageAlt:
      "Beispielbild: ein Umzugskarton wird verschlossen. Kein Auftrag von GlanzProServices.",
  },
] as const;

export type Service = (typeof services)[number];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
