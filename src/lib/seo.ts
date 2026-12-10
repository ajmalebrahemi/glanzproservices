import type { Metadata } from "next";
import { site } from "@/content/site";

const homeTitle = `${site.name} · ${site.trade} in ${site.city}`;

export const rootMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: homeTitle,
    template: `%s · ${site.name}`,
  },
  description:
    "Reinigungsfirma in Hagen für Haushalte, Büros und Gewerbe. GlanzProServices, Telefon 01590 7986729 oder kostenloses Angebot.",
  applicationName: site.name,
  authors: [{ name: site.owner }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    title: homeTitle,
    description: site.slogan,
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: site.slogan,
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim()
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION.trim(),
        },
      }
    : {}),
  robots: {
    index: true,
    follow: true,
  },
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
};

export function createMetadata({
  title,
  description,
  path,
  index = true,
}: {
  title: string;
  description: string;
  path: string;
  index?: boolean;
}): Metadata {
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path,
    },
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      title,
      description,
      url: path,
      locale: site.locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
