import type { MetadataRoute } from "next";

const BASE = "https://kovformulationlab.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/services", "/shop", "/testimonials", "/contact"];
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${BASE}${route}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.7,
  }));
}
