import { routing } from "@/i18n/routing";
import { getInsights } from "@/lib/insights";
import { siteName, siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

function escapeXml(value: string) {
  return value.replace(/[<>&'\"]/g, (character) => {
    const entities: Record<string, string> = {
      "<": "&lt;",
      ">": "&gt;",
      "&": "&amp;",
      "'": "&apos;",
      '"': "&quot;",
    };
    return entities[character];
  });
}

export async function GET(_request: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    return new Response("Not found", { status: 404 });
  }

  const language = locale === "es" ? "es-MX" : "en-US";
  const feedPath = `/${locale}/insights/rss.xml`;
  const feedUrl = new URL(feedPath, siteUrl).toString();
  const articles = getInsights(locale, { publishedOnly: true });
  const title = locale === "es" ? `${siteName} — Insights en español` : `${siteName} — Insights`;
  const description =
    locale === "es"
      ? "Artículos técnicos, perspectivas de industria, ideas de producto, benchmarks y casos de estudio de Superspace."
      : "Technical articles, industry perspectives, product insights, benchmarks and case studies from Superspace.";

  const items = articles
    .map((article) => {
      const url = new URL(`/${locale}/insights/${article.slug}`, siteUrl).toString();
      return [
        "<item>",
        `<title>${escapeXml(article.title)}</title>`,
        `<link>${escapeXml(url)}</link>`,
        `<guid isPermaLink="true">${escapeXml(url)}</guid>`,
        `<description>${escapeXml(article.description)}</description>`,
        `<pubDate>${new Date(`${article.publishedAt}T00:00:00Z`).toUTCString()}</pubDate>`,
        ...article.categories.map((category) => `<category>${escapeXml(category)}</category>`),
        "</item>",
      ].join("");
    })
    .join("");

  const lastBuildDate = articles[0]
    ? new Date(`${articles[0].updatedAt ?? articles[0].publishedAt}T00:00:00Z`).toUTCString()
    : new Date(0).toUTCString();
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${escapeXml(title)}</title><link>${escapeXml(new URL(`/${locale}/insights`, siteUrl).toString())}</link><description>${escapeXml(description)}</description><language>${language}</language><lastBuildDate>${lastBuildDate}</lastBuildDate><atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml"/>${items}</channel></rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
