import connectDB, { isMongoConfigured } from "@/lib/mongodb";
import CxBlog from "@/models/CxBlog";
import { buildBlogThumbnailUrl, CxBlogPost, STATIC_CX_BLOGS } from "@/lib/cx-blogs-data";

function estimateReadTime(content: string): string {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(3, Math.ceil(words / 220));
  return `${mins} min read`;
}

function normalizeBlogDoc(raw: Record<string, unknown>): CxBlogPost {
  const title = String(raw.title || "Verve Nova CX Insights");
  const tags = Array.isArray(raw.tags) ? raw.tags.map(String) : ["CX & BPO", "Noida"];
  const primaryTag = String(raw.category || tags[0] || "Noida BPO");
  const content = String(raw.content || "");
  const rawCover = raw.coverImage ? String(raw.coverImage) : "";

  return {
    _id: String(raw._id || raw.slug || "blog"),
    title,
    slug: String(raw.slug || ""),
    excerpt: String(raw.excerpt || title),
    category: primaryTag,
    content,
    author: String(raw.author || "Verve Nova CX Editorial Team"),
    coverImage: rawCover || buildBlogThumbnailUrl(title, primaryTag),
    tags,
    readTime: String(raw.readTime || estimateReadTime(content)),
    seoKeywords: Array.isArray(raw.seoKeywords) ? raw.seoKeywords.map(String) : tags,
    metaDescription: String(raw.metaDescription || raw.excerpt || title),
    createdAt: raw.createdAt ? new Date(raw.createdAt as string | Date).toISOString() : new Date().toISOString(),
    updatedAt: raw.updatedAt ? new Date(raw.updatedAt as string | Date).toISOString() : new Date().toISOString(),
  };
}

export async function getPublicCxBlogs(): Promise<CxBlogPost[]> {
  let dbBlogs: CxBlogPost[] = [];

  if (isMongoConfigured()) {
    try {
      await connectDB();
      const rows = await CxBlog.find().sort({ createdAt: -1 }).lean();
      dbBlogs = rows.map((row) => normalizeBlogDoc(row as Record<string, unknown>));
    } catch (err) {
      console.error("[cx-blogs] MongoDB read skipped, falling back to static articles:", err);
    }
  }

  const seenSlugs = new Set(dbBlogs.map((b) => b.slug));
  const merged = [...dbBlogs, ...STATIC_CX_BLOGS.filter((b) => !seenSlugs.has(b.slug))];

  return merged.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function getCxBlogBySlug(slug: string): Promise<CxBlogPost | null> {
  if (isMongoConfigured()) {
    try {
      await connectDB();
      const doc = await CxBlog.findOne({ slug }).lean();
      if (doc) {
        return normalizeBlogDoc(doc as Record<string, unknown>);
      }
    } catch (err) {
      console.error("[cx-blogs] MongoDB single read skipped:", err);
    }
  }

  return STATIC_CX_BLOGS.find((b) => b.slug === slug) || null;
}

/** Extract ### Q / answer pairs from Markdown FAQs section to power FAQPage JSON-LD. */
export function extractFaqsFromMarkdown(markdown: string): { q: string; a: string }[] {
  const faqHeadingIdx = markdown.search(/##\s+Frequently Asked Questions/i);
  if (faqHeadingIdx === -1) return [];

  const tail = markdown.slice(faqHeadingIdx);
  const nextH2Idx = tail.slice(5).search(/\n##\s+/);
  const section = nextH2Idx === -1 ? tail : tail.slice(0, nextH2Idx + 5);

  const matches = Array.from(section.matchAll(/###\s+(.+)\n+([\s\S]*?)(?=\n###\s+|\n---|\n##\s+|$)/g));
  return matches
    .map((m) => ({
      q: m[1].trim(),
      a: m[2].replace(/\s+/g, " ").trim(),
    }))
    .filter((item) => item.q.length > 5 && item.a.length > 10)
    .slice(0, 6);
}
