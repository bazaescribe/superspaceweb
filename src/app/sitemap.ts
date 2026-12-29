import type { MetadataRoute } from "next";

import { ignitionPath, ignitionPathForLocale } from "@/i18n/ignition-path";
import { routing } from "@/i18n/routing";
import { getPublications, getResearchProjects } from "@/lib/institutional-content";
import { siteUrl } from "@/lib/seo";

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
  "/labs",
  "/company",
  "/journal",
  "/manifesto",
  "/careers",
  "/contact",
  "/privacy",
  "/terms",
  "/faq",
] as const;

const localizedUrl = (route: string, locale: string) =>
  new URL(
    route === ignitionPath ? ignitionPathForLocale(locale) : `/${locale}${route === "/" ? "" : route}`,
    siteUrl,
  ).toString();

function entry(route: string, locale: string): MetadataRoute.Sitemap[number] {
  return {
    url: localizedUrl(route, locale),
    alternates: {
      languages: Object.fromEntries(routing.locales.map((language) => [language, localizedUrl(route, language)])),
    },
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route === "/privacy" || route === "/terms" ? 0.3 : 0.8,
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = routes.flatMap((route) => routing.locales.map((locale) => entry(route, locale)));
  const publications = routing.locales.flatMap((locale) =>
    getPublications(locale, { publishedOnly: true }).map((item) => entry(`/journal/${item.slug}`, locale)),
  );
  const projects = routing.locales.flatMap((locale) =>
    getResearchProjects(locale, { publishedOnly: true }).map((item) => entry(`/labs/${item.slug}`, locale)),
  );
  return [...staticEntries, ...publications, ...projects];
}
