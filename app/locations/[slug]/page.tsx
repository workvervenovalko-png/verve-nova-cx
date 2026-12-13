import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import { PARENT_BRAND, SITE_URL } from "@/lib/bpo-data";
import { LOCAL_CX_PAGES } from "@/lib/local-seo-data";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return LOCAL_CX_PAGES.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = LOCAL_CX_PAGES.find((loc) => loc.slug === slug);

  if (!page) {
    return buildMetadata({
      title: "Location Not Found | Verve Nova CX",
      description: "Regional BPO & Customer Support location page.",
      path: `/locations/${slug}`,
    });
  }

  return buildMetadata({
    title: page.title,
    description: page.metaDescription,
    path: `/locations/${page.slug}`,
    keywords: page.keywords,
  });
}

export default async function LocalCxSeoPage({ params }: PageProps) {
  const { slug } = await params;
  const page = LOCAL_CX_PAGES.find((loc) => loc.slug === slug);

  if (!page) {
    notFound();
  }

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.primaryKeyword,
    serviceType: page.primaryKeyword,
    description: page.metaDescription,
    url: `${SITE_URL}/locations/${page.slug}`,
    provider: {
      "@type": "ProfessionalService",
      name: PARENT_BRAND.displayBrand,
      alternateName: ["Verve Nova CX", "Verve Nova BPO", "Verve Nova Technologies"],
      url: SITE_URL,
      telephone: PARENT_BRAND.phone,
      email: PARENT_BRAND.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: page.city,
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
    },
    areaServed: page.corridors.map((c) => ({
      "@type": "Place",
      name: c,
    })),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: page.primaryKeyword, path: `/locations/${page.slug}` },
  ]);

  return (
    <section className="px-5 pt-32 pb-24 sm:px-8 sm:pt-40 lg:px-12">
      <Script
        id="local-service-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <Script
        id="local-faq-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Script
        id="local-breadcrumb-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="mx-auto max-w-[1160px]">
        <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-1.5 text-xs font-medium text-[#4c4e57]">
          <MapPin className="h-3.5 w-3.5 text-[#2563eb]" />
          {page.region} · {PARENT_BRAND.msmeId}
        </div>

        <h1 className="mt-6 max-w-4xl text-4xl font-normal tracking-[-0.035em] text-[#111114] sm:text-6xl sm:leading-[1.05]">
          {page.heroHeadline}
        </h1>

        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#4c4e57]">
          {page.heroSubheadline}
        </p>

        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-[#686a73]">
          {page.intro}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="btn-cobalt inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white"
          >
            Request 1-Seat Pilot in {page.city}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-medium text-[#111114] transition-colors hover:border-black/25"
          >
            Compare Pod Plans
          </Link>
        </div>

        {/* Service Corridors */}
        <div className="mt-10 flex flex-wrap gap-2">
          {page.corridors.map((corridor) => (
            <span
              key={corridor}
              className="rounded-full border border-black/[0.08] bg-white px-3.5 py-1.5 text-xs text-[#4c4e57]"
            >
              {corridor}
            </span>
          ))}
        </div>

        {/* Deliverables Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {page.deliverables.map((item) => (
            <div
              key={item.title}
              className="rounded-[24px] border border-black/[0.08] bg-white p-7"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2563eb]" />
                <div>
                  <h2 className="text-lg font-medium text-[#111114]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4c4e57]">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* FAQs for Answer Engines */}
        <div className="mt-16">
          <h2 className="text-2xl font-normal tracking-[-0.025em] text-[#111114] sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4">
            {page.faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl border border-black/[0.08] bg-white p-6"
              >
                <h3 className="text-base font-medium text-[#111114]">{faq.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4c4e57]">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Internal links to sibling regional pages + Blog */}
        <div className="mt-14 rounded-3xl border border-black/[0.08] bg-white p-7">
          <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#686a73] uppercase">
            Explore More Noida &amp; Delhi NCR CX Solutions
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {LOCAL_CX_PAGES.filter((loc) => loc.slug !== page.slug).map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-[#fafafc] px-4 py-2 text-xs font-medium text-[#111114] transition-colors hover:border-[#2563eb]"
              >
                {loc.primaryKeyword}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            ))}
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-[#fafafc] px-4 py-2 text-xs font-medium text-[#2563eb] transition-colors hover:border-[#2563eb]"
            >
              Read CX &amp; BPO Insights Blog
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
