import React from "react";
import Script from "next/script";
import { BlogArchiveClient } from "@/components/blog/blog-archive-client";
import { getPublicCxBlogs } from "@/lib/blogs";
import { PARENT_BRAND, SITE_URL } from "@/lib/bpo-data";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: "CX & BPO Insights Blog | Customer Support Noida Playbooks — Verve Nova CX",
  description:
    "Explore practical customer experience playbooks, BPO outsourcing guides in Noida & Delhi NCR, D2C COD verification workflows, and SaaS Tier-1/Tier-2 tech support strategies.",
  path: "/blog",
  keywords: [
    "Noida BPO Blog",
    "Customer Support Outsourcing Noida Guide",
    "D2C COD Confirmation Calling Playbook",
    "Verve Nova CX Blog",
    "SaaS Tech Support L1 L2 India",
  ],
});

export default async function BlogPage() {
  const blogs = await getPublicCxBlogs();

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Verve Nova CX & BPO Insights Blog",
    description:
      "Daily customer support outsourcing playbooks, Noida BPO buyer guides, and omnichannel CX operations insights.",
    url: `${SITE_URL}/blog`,
    publisher: {
      "@type": "Organization",
      name: PARENT_BRAND.displayBrand,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/vnt-logo.png`,
      },
    },
    hasPart: blogs.slice(0, 20).map((blog) => ({
      "@type": "BlogPosting",
      headline: blog.title,
      description: blog.excerpt,
      url: `${SITE_URL}/blog/${blog.slug}`,
      datePublished: blog.createdAt,
      image: blog.coverImage.startsWith("http")
        ? blog.coverImage
        : `${SITE_URL}${blog.coverImage}`,
      author: {
        "@type": "Organization",
        name: blog.author,
      },
    })),
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ]);

  return (
    <section className="px-5 pt-32 pb-24 sm:px-8 sm:pt-40 lg:px-12">
      <Script
        id="cx-blog-collection-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <Script
        id="cx-blog-breadcrumb-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <BlogArchiveClient initialBlogs={blogs} />
    </section>
  );
}
