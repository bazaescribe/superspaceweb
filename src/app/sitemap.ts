import type { MetadataRoute } from "next";

import { routing } from "@/i18n/routing";
import { getInsightLocales, getInsights } from "@/lib/insights";
import { siteUrl } from "@/lib/seo";

const routes = [
  "/",
  "/product",
  "/capabilities",
  "/how-it-works",
  "/insights",
  "/company",
  "/manifesto",
  "/careers",
  "/contact",
  "/privacy",
  "/terms",
  "/faq",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = routes.flatMap((route) =>
    routing.locales.map((locale) => ({
      url: new URL(`/${locale}${route === "/" ? "" : route}`, siteUrl).toString(),
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((language) => [
            language,
            new URL(`/${language}${route === "/" ? "" : route}`, siteUrl).toString(),
          ]),
        ),
      },
      changeFrequency: route === "/" || route === "/insights" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "/" ? 1 : route === "/privacy" || route === "/terms" ? 0.3 : 0.8,
    })),
  );

  const articles = routing.locales.flatMap((locale) =>
    getInsights(locale, { publishedOnly: true }).map((article) => {
      const path = `/insights/${article.slug}`;
      return {
        url: new URL(`/${locale}${path}`, siteUrl).toString(),
        lastModified: article.updatedAt ?? article.publishedAt,
        alternates: {
          languages: Object.fromEntries(
            getInsightLocales(article.slug, { publishedOnly: true }).map((language) => [
              language,
              new URL(`/${language}${path}`, siteUrl).toString(),
            ]),
          ),
        },
        changeFrequency: "monthly" as const,
        priority: 0.7,
      };
    }),
  );

  return [...pages, ...articles];
}
