import { cache } from "react";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";

import { routing } from "../i18n/routing.ts";

export type InsightLocale = (typeof routing.locales)[number];
export type InsightStatus = "draft" | "published";

export type InsightAuthor = {
  name: string;
  role?: string;
};

export type InsightArticle = {
  slug: string;
  locale: InsightLocale;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  status: InsightStatus;
  categories: string[];
  authors: InsightAuthor[];
  coverImage?: string;
  coverAlt?: string;
  body: string;
  readingMinutes: number;
};

const contentRoot = join(process.cwd(), "content", "insights");

function requiredString(value: unknown, field: string, file: string) {
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`${file}: frontmatter field "${field}" must be a non-empty string.`);
  }
  return value.trim();
}

function optionalString(value: unknown, field: string, file: string) {
  if (value === undefined) return undefined;
  return requiredString(value, field, file);
}

function stringList(value: unknown, field: string, file: string) {
  if (!Array.isArray(value) || value.length === 0 || value.some((item) => typeof item !== "string" || !item.trim())) {
    throw new Error(`${file}: frontmatter field "${field}" must be a non-empty string list.`);
  }
  return value.map((item) => (item as string).trim());
}

function authors(value: unknown, file: string): InsightAuthor[] {
  if (!Array.isArray(value) || value.length === 0) {
    throw new Error(`${file}: frontmatter field "authors" must contain at least one author.`);
  }

  return value.map((author, index) => {
    if (typeof author === "string") return { name: requiredString(author, `authors[${index}]`, file) };
    if (!author || typeof author !== "object") {
      throw new Error(`${file}: each author must be a name or an object with a name.`);
    }
    const entry = author as Record<string, unknown>;
    return {
      name: requiredString(entry.name, `authors[${index}].name`, file),
      role: optionalString(entry.role, `authors[${index}].role`, file),
    };
  });
}

function isoDate(value: unknown, field: string, file: string) {
  const date = requiredString(value, field, file);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(`${date}T00:00:00Z`))) {
    throw new Error(`${file}: frontmatter field "${field}" must use YYYY-MM-DD.`);
  }
  return date;
}

function parseArticle(file: string, locale: InsightLocale): InsightArticle {
  const source = readFileSync(file, "utf8");
  const { data, content } = matter(source);
  const slug =
    file
      .split("/")
      .at(-1)
      ?.replace(/\.mdx$/, "") ?? "";
  const status = requiredString(data.status, "status", file);
  if (status !== "draft" && status !== "published") {
    throw new Error(`${file}: frontmatter field "status" must be "draft" or "published".`);
  }

  const coverImage = optionalString(data.coverImage, "coverImage", file);
  const coverAlt = optionalString(data.coverAlt, "coverAlt", file);
  if (coverImage && !coverAlt) throw new Error(`${file}: coverAlt is required when coverImage is set.`);

  const wordCount = content.trim().split(/\s+/).filter(Boolean).length;
  return {
    slug,
    locale,
    title: requiredString(data.title, "title", file),
    description: requiredString(data.description, "description", file),
    publishedAt: isoDate(data.publishedAt, "publishedAt", file),
    updatedAt: data.updatedAt ? isoDate(data.updatedAt, "updatedAt", file) : undefined,
    status,
    categories: stringList(data.categories, "categories", file),
    authors: authors(data.authors, file),
    coverImage,
    coverAlt,
    body: content,
    readingMinutes: Math.max(1, Math.ceil(wordCount / 220)),
  };
}

const loadAllArticles = cache(() =>
  routing.locales.flatMap((locale) => {
    const directory = join(contentRoot, locale);
    if (!existsSync(directory)) return [];
    return readdirSync(directory)
      .filter((file) => file.endsWith(".mdx"))
      .map((file) => parseArticle(join(directory, file), locale));
  }),
);

export function draftsAreVisible() {
  return (
    process.env.NODE_ENV === "development" ||
    process.env.VERCEL_ENV === "preview" ||
    process.env.INSIGHTS_INCLUDE_DRAFTS === "true"
  );
}

export function getInsights(locale: string, options: { publishedOnly?: boolean } = {}) {
  const includeDrafts = !options.publishedOnly && draftsAreVisible();
  return loadAllArticles()
    .filter((article) => article.locale === locale && (article.status === "published" || includeDrafts))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getInsight(locale: string, slug: string) {
  return getInsights(locale).find((article) => article.slug === slug);
}

export function getInsightLocales(slug: string, options: { publishedOnly?: boolean } = {}) {
  return routing.locales.filter((locale) => getInsights(locale, options).some((article) => article.slug === slug));
}

export function getInsightStaticParams() {
  return routing.locales.flatMap((locale) => getInsights(locale).map(({ slug }) => ({ locale, slug })));
}
