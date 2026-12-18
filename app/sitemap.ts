import type { MetadataRoute } from "next";
import { business, services } from "@/lib/content";
import { locations } from "@/lib/locations";
import { posts } from "@/lib/pages";

/** Every page of the site, built from the same data the pages are. */
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, lastModified?: string): MetadataRoute.Sitemap[number] => ({
    url: `${business.url}${path}`,
    ...(lastModified && { lastModified }),
    priority,
  });
  return [
    page("", 1),
    page("/services", 0.9),
    ...services.map((s) => page(`/services/${s.slug}`, 0.9)),
    page("/locations", 0.8),
    ...locations.map((l) => page(`/locations/${l.slug}`, 0.8)),
    page("/about", 0.6),
    page("/gallery", 0.6),
    page("/blog", 0.6),
    ...posts.map((p) => page(`/blog/${p.slug}`, 0.5, p.date)),
  ];
}
