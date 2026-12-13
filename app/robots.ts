import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/bpo-data";

export default function robots(): MetadataRoute.Robots {
  const bots = [
    "*",
    "Googlebot",
    "Bingbot",
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-Web",
    "anthropic-ai",
    "PerplexityBot",
    "Google-Extended",
    "Applebot",
    "Applebot-Extended",
    "CCBot",
    "Meta-ExternalAgent",
    "Amazonbot",
    "cohere-ai",
  ];

  return {
    rules: bots.map((userAgent) => ({
      userAgent,
      allow: ["/", "/api/blog/thumbnail"],
      disallow: ["/api/cron/", "/api/contact"],
    })),
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
