import type { MetadataRoute } from "next";
import { getPublicCxBlogs } from "@/lib/blogs";
import { SITE_URL } from "@/lib/bpo-data";
import { LOCAL_CX_PAGES } from "@/lib/local-seo-data";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const staticRoutes = [
    { path: "/", priority: 1.0, changeFrequency: "daily" as const },
    { path: "/services", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/blog", priority: 0.92, changeFrequency: "daily" as const },
    { path: "/case-studies", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/operations", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/privacy", priority: 0.4, changeFrequency: "yearly" as const },
    { path: "/terms", priority: 0.4, changeFrequency: "yearly" as const },
  ];

  const coreEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: route.path === "/" ? SITE_URL : `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const locationEntries: MetadataRoute.Sitemap = LOCAL_CX_PAGES.map((loc) => ({
    url: `${SITE_URL}/locations/${loc.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.92,
  }));

  const blogs = await getPublicCxBlogs();
  const blogEntries: MetadataRoute.Sitemap = blogs.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt || post.createdAt || now),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [...coreEntries, ...locationEntries, ...blogEntries];
}
