import { getPublicCxBlogs } from "@/lib/blogs";
import { SITE_URL } from "@/lib/bpo-data";

export const revalidate = 3600;

function escapeXml(str: string): string {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const blogs = await getPublicCxBlogs();

  const itemsXml = blogs
    .slice(0, 30)
    .map((blog) => {
      const link = `${SITE_URL}/blog/${blog.slug}`;
      const pubDate = new Date(
        blog.updatedAt || blog.createdAt || Date.now()
      ).toUTCString();
      return `    <item>
      <title>${escapeXml(blog.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(blog.category || "Noida BPO")}</category>
      <description>${escapeXml(blog.excerpt || blog.title)}</description>
    </item>`;
    })
    .join("\n");

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Verve Nova CX &amp; BPO — Customer Support Noida &amp; CX Insights</title>
    <link>${SITE_URL}/blog</link>
    <description>Managed customer support pods, Noida &amp; Delhi NCR BPO guides, D2C COD playbooks, and SaaS technical support dispatches from Verve Nova CX.</description>
    <language>en-in</language>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>`;

  return new Response(rssXml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
