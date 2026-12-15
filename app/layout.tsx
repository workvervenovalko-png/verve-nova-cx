import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { SmoothScroll } from "@/components/smooth-scroll";
import { RulerProgress } from "@/components/ruler-progress";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { BPO_FAQS, PARENT_BRAND, SITE_URL } from "@/lib/bpo-data";
import { buildMetadata } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  ...buildMetadata({
    title:
      "Verve Nova CX & BPO | Customer Support & BPO Outsourcing in Noida, Delhi NCR",
    description:
      "Verve Nova CX (vervenova.cx) provides managed customer support, BPO services in Noida, D2C WhatsApp/Voice CX, COD verification, and Tier-1/Tier-2 tech support pods under Verve Nova Technologies (MSME: UDYAM-UP-10-0047070).",
    path: "/",
  }),
  verification: {
    google: "GfKcs2U6i040Xdk3gc6yBf27eDH2FyIyiqlP4GxQgYE",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const knowledgeGraphJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["ProfessionalService", "LocalBusiness", "Organization"],
        "@id": `${SITE_URL}/#organization`,
        name: PARENT_BRAND.displayBrand,
        legalName: "Verve Nova Technologies",
        alternateName: [
          "vervenova.cx",
          "Verve Nova CX",
          "VerveNova CX",
          "Verve Nova BPO",
          "VerveNova BPO",
          "Verve Nova Technologies BPO",
          "Verve Nova Tech",
          "VNT CX",
          "VNT BPO",
          "Verva Nova",
          "Verv Nova",
          "Verve Nove",
          "Varve Nova",
          "Verve Nova Customer Support Noida",
          "bpo.vervenovatech.com",
          "cx.vervenovatech.com",
        ],
        url: SITE_URL,
        logo: `${SITE_URL}/vnt-logo.png`,
        image: `${SITE_URL}/api/blog/thumbnail?title=${encodeURIComponent(
          "Managed Customer Support & BPO Pods in Noida, Delhi NCR"
        )}&tag=${encodeURIComponent("Verve Nova CX")}`,
        email: PARENT_BRAND.email,
        telephone: PARENT_BRAND.phone,
        founder: {
          "@type": "Person",
          name: "Puneet Kushwaha",
          jobTitle: "Founder & CEO",
        },
        parentOrganization: {
          "@type": "Organization",
          name: PARENT_BRAND.name,
          url: PARENT_BRAND.parentUrl,
          identifier: PARENT_BRAND.msmeId,
        },
        identifier: PARENT_BRAND.msmeId,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Noida",
          addressRegion: "Uttar Pradesh",
          addressCountry: "IN",
        },
        areaServed: [
          "Noida",
          "Greater Noida",
          "Delhi NCR",
          "Gurgaon",
          "Ghaziabad",
          "India",
          "United Arab Emirates",
          "United Kingdom",
          "United States",
        ],
        knowsAbout: [
          "BPO Services in Noida",
          "Customer Support Outsourcing in Noida",
          "Omnichannel WhatsApp & Voice Support",
          "D2C COD Confirmation & NDR Calling",
          "Tier-1 & Tier-2 Technical Support",
          "SaaS Helpdesk Operations",
          "Back-Office CRM Hygiene",
          "White-Label Agency Support Pods",
        ],
        sameAs: [
          PARENT_BRAND.parentUrl,
          "https://bpo.vervenovatech.com",
          "https://www.linkedin.com/company/verve-nova-cx/",
          "https://www.outsourceaccelerator.com/company/verve-nova-cx-verve-nova-technologies/",
          "https://techbehemoths.com/company/verve-nova-technologies-vnt",
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer support and BPO sales",
            email: "cx@vervenovatech.com",
            telephone: PARENT_BRAND.phone,
            availableLanguage: ["English", "Hindi"],
            areaServed: ["IN", "AE", "GB", "US"],
          },
          {
            "@type": "ContactPoint",
            contactType: "sales",
            email: "sales@vervenovatech.com",
            telephone: PARENT_BRAND.phone,
            availableLanguage: ["English", "Hindi"],
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Managed CX & BPO Pod Plans",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Starter Pod (1 Dedicated CX Seat)",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Growth Pod (2 to 5 Dedicated CX or Tech Support Seats)",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Enterprise & White-Label BPO Desk",
              },
            },
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Verve Nova CX & BPO (vervenova.cx)",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE_URL}/blog?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: BPO_FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased selection:bg-[#2563eb] selection:text-white">
        <Script
          id="cx-knowledge-graph-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(knowledgeGraphJsonLd),
          }}
        />
        <SmoothScroll>
          <Navbar />
          <RulerProgress />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
