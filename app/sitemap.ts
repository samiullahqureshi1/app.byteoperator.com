import { MetadataRoute } from "next";
import { siteConfig } from "@/data/siteConfig";
import { appsData } from "@/data/apps";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  // Static routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date("2026-01-15"),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/apps`,
      lastModified: new Date("2026-01-15"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/solutions`,
      lastModified: new Date("2026-01-15"),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date("2026-01-15"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/support`,
      lastModified: new Date("2026-01-15"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date("2026-01-15"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date("2026-01-15"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  // Dynamic application routes
  const appRoutes: MetadataRoute.Sitemap = appsData.map((app) => ({
    url: `${baseUrl}/apps/${app.slug}`,
    lastModified: new Date("2026-01-15"),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...appRoutes];
}
