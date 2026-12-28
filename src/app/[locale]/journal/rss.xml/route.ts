import { getPublications } from "@/lib/institutional-content";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

function escapeXml(value: string) {
  return value.replace(
    /[<>&'\"]/g,
    (character) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[character] ?? character,
  );
}

export async function GET(_request: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const path = `/${locale}/journal`;
  const items = getPublications(locale, { publishedOnly: true })
    .map((publication) => {
      const url = new URL(`${path}/${publication.slug}`, siteUrl).toString();
      const date = publication.publishedAt
        ? `<pubDate>${new Date(`${publication.publishedAt}T00:00:00Z`).toUTCString()}</pubDate>`
        : "";
      return `<item><title>${escapeXml(publication.title)}</title><link>${url}</link><guid>${url}</guid><description>${escapeXml(publication.description)}</description>${date}</item>`;
    })
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Superspace Journal</title><link>${new URL(path, siteUrl)}</link><description>Superspace writing on engineering, research, operations, and company building.</description>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
