import type { MetadataRoute } from "next";

const siteUrl = "https://7mountain-poker.vercel.app";

// Feature pages with their paths
const featurePages = [
  "spielabend",
  "tv-modus",
  "fernbedienung",
  "liga",
  "blindstruktur",
  "icm-rechner",
];

// Blog articles
const blogArticles = [
  "poker-turnier-planen",
  "perfekte-blindstruktur",
  "poker-timer-vergleich",
  "poker-liga-organisieren",
  "icm-erklaert",
  "poker-chips-guide",
  "multi-table-turnier",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // Homepage
    {
      url: siteUrl,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    // Feature pages
    ...featurePages.map((page) => ({
      url: `${siteUrl}/features/${page}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    // Blog articles
    ...blogArticles.map((slug) => ({
      url: `${siteUrl}/blog/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    // Blog index
    {
      url: `${siteUrl}/blog`,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    // Support page
    {
      url: `${siteUrl}/unterstuetzen`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    // Legal pages
    {
      url: `${siteUrl}/impressum`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${siteUrl}/datenschutz`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
