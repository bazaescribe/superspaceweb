import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { ignitionPath, ignitionPathForLocale } from "@/i18n/ignition-path";

const routes = [
  "/",
  "/product",
  "/ontology",
  "/operations",
  "/applications",
  "/capabilities",
  "/intelligence",
  "/pricing",
  ignitionPath,
  "/how-it-works",
  "/company",
  "/manifesto",
  "/careers",
  "/contact",
  "/privacy",
  "/terms",
  "/faq",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const localizedUrl = (route: string, locale: string) =>
    new URL(
      route === ignitionPath ? ignitionPathForLocale(locale) : `/${locale}${route === "/" ? "" : route}`,
      siteUrl,
    ).toString();
  return routes.flatMap((route) =>
    ["en", "es"].map((locale) => ({
      url: localizedUrl(route, locale),
      alternates: {
        languages: Object.fromEntries(["en", "es"].map((language) => [language, localizedUrl(route, language)])),
      },
      changeFrequency: route === "/" ? "weekly" : "monthly",
      priority: route === "/" ? 1 : route === "/privacy" || route === "/terms" ? 0.3 : 0.8,
    })),
  );
}
