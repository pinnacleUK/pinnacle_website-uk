import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { getAllSlugs } from "@/lib/universities";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${SITE.url}${path}`,
    changeFrequency: "weekly",
    priority,
  });
  return [
    page("", 1),
    page("/eligibility", 0.9),
    page("/contact", 0.8),
    page("/about", 0.6),
    page("/privacy", 0.2),
    ...getAllSlugs().map((slug) => page(`/universities/${slug}`, 0.7)),
  ];
}
