import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} · ${site.trade}`,
    short_name: site.brand,
    description: site.slogan,
    start_url: "/",
    display: "standalone",
    background_color: "#F3F6F8",
    theme_color: "#101E30",
    lang: "de",
  };
}
