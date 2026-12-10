import type { MetadataRoute } from "next";
import { publicRoutes } from "@/content/navigation";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((route) => ({
    url: new URL(route.path, site.url).toString(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
