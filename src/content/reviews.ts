export type Review = {
  id: string;
  quote: string;
  name: string;
  detail?: string;
  rating: number;
  reviewedAt: string;
  source: "manual-verified" | "sample";
  verifiedAt: string;
};

/**
 * Sample entries use source "sample" and are labelled Beispiel on the site.
 * They are not customer reviews.
 * To publish a real review, replace the sample fields:
 * 1. Put the customer's exact words in quote.
 * 2. Set name, detail, rating from 1 to 5, and reviewedAt.
 * 3. Change source to "manual-verified".
 * 4. Set verifiedAt to the day the review was checked.
 * 5. Delete every remaining source "sample" entry.
 */
export const reviews: readonly Review[] = [
  {
    id: "sample-berger",
    quote:
      "Die Wohnung war nach dem Termin ruhig, gründlich und ohne Hektik gereinigt. Besonders die Fenster und die Küche haben wir so sauber nicht erwartet. Wir buchen den nächsten Termin.",
    name: "Familie Berger",
    detail: "Hagen",
    rating: 5,
    reviewedAt: "2025-11-02",
    source: "sample",
    verifiedAt: "2026-12-11",
  },
  {
    id: "sample-klein",
    quote: "Pünktlich, freundlich und das Büro war am Abend wieder benutzbar.",
    name: "Mara Klein",
    detail: "Büro",
    rating: 5,
    reviewedAt: "2026-06-18",
    source: "sample",
    verifiedAt: "2026-12-11",
  },
  {
    id: "sample-weber",
    quote:
      "Vom ersten Gespräch bis zur Übergabe war alles klar besprochen. Die Treppenhausreinigung ist seitdem gleichmäßig, und wir müssen nicht mehr nachfassen.",
    name: "Jonas Weber",
    detail: "Gewerbe",
    rating: 4,
    reviewedAt: "2026-02-09",
    source: "sample",
    verifiedAt: "2026-12-11",
  },
  {
    id: "sample-demir",
    quote: "Sorgfältige Endreinigung vor dem Auszug. Die Übergabe lief ohne Nacharbeit.",
    name: "Aylin Demir",
    detail: "Wohnung",
    rating: 5,
    reviewedAt: "2026-09-01",
    source: "sample",
    verifiedAt: "2026-12-11",
  },
];
