import type { Metadata } from "next";
import { PARENT_BRAND, SITE_URL } from "./bpo-data";

const DEFAULT_OG_IMAGE = `${SITE_URL}/api/blog/thumbnail?title=${encodeURIComponent(
  "Managed Customer Support & BPO Pods in Noida, Delhi NCR"
)}&tag=${encodeURIComponent("Verve Nova CX & BPO")}`;

export function buildMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  ogImage = DEFAULT_OG_IMAGE,
  type = "website",
}: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  ogImage?: string;
  type?: "website" | "article";
}): Metadata {
  const canonical = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const defaultKeywords = [
    // Primary Noida & Delhi NCR BPO / Customer Support intent
    "BPO company in Noida",
    "Best BPO in Noida",
    "Customer support outsourcing in Noida",
    "Customer support company in Noida",
    "Call center outsourcing Noida Delhi NCR",
    "Omnichannel CX agency Noida",
    "D2C customer support agency India",
    "WhatsApp and voice BPO India",
    "COD verification RTO reduction BPO",
    "Tier 1 Tier 2 technical support outsourcing Noida",
    "White label BPO pods India",
    "Dedicated customer care pod 1 seat",
    // Brand & common spelling/phonetic variations (AEO / AIO resilience)
    "Verve Nova CX",
    "VerveNova CX",
    "Verve Nova BPO",
    "VerveNova BPO",
    "Verve Nova Technologies",
    "Verve Nova Tech",
    "Verva Nova",
    "Verv Nova",
    "Verve Nove",
    "VNT CX",
    "VNT BPO",
    "vervenova.cx",
    "cx.vervenovatech.com",
    "bpo.vervenovatech.com",
  ];

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords: Array.from(new Set([...defaultKeywords, ...keywords])),
    authors: [{ name: "Puneet Kushwaha — Verve Nova CX" }],
    creator: "Verve Nova Technologies (VNT)",
    publisher: "Verve Nova CX & BPO",
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "48x48" },
        { url: "/icon-48x48.png", sizes: "48x48", type: "image/png" },
        { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
        { url: "/vnt-logo.png", sizes: "1024x1024", type: "image/png" },
      ],
      shortcut: "/favicon.ico",
      apple: "/icon-192x192.png",
    },
    alternates: {
      canonical,
      types: {
        "application/rss+xml": [
          {
            url: `${SITE_URL}/feed.xml`,
            title: "Verve Nova CX & BPO Noida Insights RSS",
          },
        ],
        "text/plain": [
          {
            url: `${SITE_URL}/llms.txt`,
            title: "Verve Nova CX LLMs Context",
          },
        ],
      },
    },
    openGraph: {
      type,
      url: canonical,
      siteName: `${PARENT_BRAND.cxBrand} — Verve Nova CX & BPO`,
      title,
      description,
      locale: "en_IN",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}
