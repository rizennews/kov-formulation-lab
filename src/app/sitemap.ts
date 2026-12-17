import type { MetadataRoute } from "next";

const BASE = "https://kovformulationlab.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/services", "/shop", "/testimonials", "/contact", "/track-order", "/policies/shipping", "/policies/returns", "/policies/refund", "/policies/privacy", "/policies/terms"];
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${BASE}${route}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.7,
  }));
}
