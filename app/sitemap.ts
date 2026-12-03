import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { software } from "@/content/software";

/** Only routes that exist. Add each new page here when it is built. Never /dev/*. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    site.routes.home,
    site.routes.services,
    ...services.map((s) => `${site.routes.services}/${s.slug}`),
    site.routes.software,
    ...software.map((p) => `${site.routes.software}/${p.slug}`),
    site.routes.bundle,
  ].map((path) => ({ url: new URL(path, site.url).toString() }));
}
