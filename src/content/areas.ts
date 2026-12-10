import type { Service } from "@/content/services";

export const areas: readonly {
  slug: string;
  name: string;
  note: string;
  body: readonly string[];
  services: readonly Service["slug"][];
}[] = [
  {
    slug: "hagen",
    name: "Hagen",
    note: "Sitz von GlanzProServices.",
    body: [
      "GlanzProServices sitzt in der Hochstraße 12, 58095 Hagen. Telefon, WhatsApp und das Angebotsformular gehören zu diesem Standort. Geöffnet ist Montag bis Samstag von 08:00 bis 18:00 Uhr, Sonntag geschlossen.",
      "Für ein Gebäude in Hagen nennen Sie die Leistung und die Adresse. Fensterreinigung, Glasreinigung, Büroreinigung, Grundreinigung, Treppenhausreinigung, Solarreinigung und Dachrinnenreinigung werden von hier aus abgestimmt.",
    ],
    services: [
      "gebaeudereinigung",
      "glas-und-fensterreinigung",
      "bueroreinigung",
      "solarreinigung",
      "dachrinnenreinigung",
    ],
  },
  {
    slug: "dortmund",
    name: "Dortmund",
    note: "Teil des Einsatzgebiets, kein zweiter Standort.",
    body: [
      "Dortmund gehört zum Einsatzgebiet. Einen zweiten Betriebssitz gibt es dort nicht. Gebäudereinigung und die übrigen Leistungen werden vom Sitz in Hagen aus terminiert.",
      "Schreiben Sie den Stadtteil oder die genaue Adresse in die Anfrage. Daran entscheidet sich, ob der Auftrag in den normalen Einsatz passt.",
    ],
    services: ["gebaeudereinigung", "bueroreinigung", "glas-und-fensterreinigung"],
  },
  {
    slug: "iserlohn",
    name: "Iserlohn",
    note: "Teil des Einsatzgebiets, abgestimmt von Hagen.",
    body: [
      "Iserlohn ist ein genannter Ort im Einsatzgebiet, kein eigener Standort. Wenn Sie dort einen Reinigungsservice brauchen, gilt derselbe Ablauf wie in Hagen: Leistung, Adresse und Wunschtermin im Angebot.",
      "Telefon und WhatsApp erreichen den Betrieb in Hagen. Die Arbeit vor Ort folgt erst nach dieser Absprache.",
    ],
    services: ["unterhaltsreinigung", "grundreinigung", "treppenhausreinigung"],
  },
  {
    slug: "schwerte",
    name: "Schwerte",
    note: "Teil des Einsatzgebiets, kein Standort vor Ort.",
    body: [
      "Gebäudereinigung in Schwerte fragen Sie bei GlanzProServices in Hagen an. Eine Filiale in Schwerte gibt es nicht.",
      "Nennen Sie das Gebäude und die gewünschte Leistung. Fenster, Treppenhaus, Büro oder eine umfassendere Gebäudereinigung können einzeln oder zusammen beauftragt werden.",
    ],
    services: ["gebaeudereinigung", "treppenhausreinigung", "glas-und-fensterreinigung"],
  },
];
