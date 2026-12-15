"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react";
import { PARENT_BRAND } from "@/lib/bpo-data";

const CAPABILITY_AND_HUB_LINKS = [
  { label: "Omnichannel D2C & Voice CX", href: "/services#omnichannel-cx", dot: "#0088ff" },
  { label: "Tier-1 & Tier-2 Tech Support", href: "/services#tech-support", dot: "#38bdf8" },
  { label: "Back-Office & CRM Ops", href: "/services#back-office-ops", dot: "#2563eb" },
  { label: "White-Label Agency Pods", href: "/services#white-label-bpo", dot: "#7c3aed" },
  { label: "BPO Company in Noida", href: "/locations/bpo-company-in-noida", dot: "#a78bfa" },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      data-dark-section="true"
      className="relative overflow-hidden bg-[#0d0d10] text-white"
    >
      <div className="relative mx-auto max-w-[1380px] px-5 pt-20 pb-8 sm:px-8 lg:px-12 lg:pt-24">
        {/* Top Kyrik-Inspired Contact Row */}
        <div className="flex flex-col justify-between gap-12 border-b border-white/10 pb-16 lg:flex-row lg:items-center">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] font-medium tracking-[0.22em] text-white/45 uppercase">
              ( Contact )
            </p>

            <h2 className="mt-5 text-[52px] leading-[0.94] font-semibold tracking-[-0.04em] sm:text-[76px] lg:text-[94px]">
              <span className="block text-white">Let&apos;s elevate</span>
              <span className="block bg-gradient-to-r from-[#38bdf8] via-[#3b82f6] to-[#a78bfa] bg-clip-text text-transparent">
                customer
              </span>
              <span className="block text-white">support.</span>
            </h2>

            {/* Email Link + Rotating Circular Badge */}
            <div className="mt-10 flex flex-wrap items-center gap-6 sm:gap-8">
              <a
                href={`mailto:${PARENT_BRAND.email}`}
                className="group inline-flex items-center gap-3 border-b border-white/30 pb-2 text-2xl font-normal tracking-[-0.02em] text-white transition-colors hover:border-[#38bdf8] hover:text-[#38bdf8] sm:text-[32px]"
              >
                <span>{PARENT_BRAND.email}</span>
                <ArrowUpRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <Link
                href="/contact"
                aria-label="Start a dedicated CX pod"
                className="group relative inline-flex h-[84px] w-[84px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0088ff] via-[#2563eb] to-[#7c3aed] transition-transform duration-300 hover:scale-105"
              >
                <svg
                  viewBox="0 0 100 100"
                  className="h-full w-full animate-[spin_16s_linear_infinite] p-1"
                >
                  <defs>
                    <path
                      id="footer-stamp-circle"
                      d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text
                    fill="rgba(255,255,255,0.92)"
                    fontSize="8.8"
                    fontWeight="600"
                    letterSpacing="2.2"
                  >
                    <textPath href="#footer-stamp-circle" startOffset="0%">
                      START A POD • BOOK PILOT •
                    </textPath>
                  </text>
                </svg>
                <ArrowRight className="absolute h-4 w-4 text-white transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Right Brand Monogram Emblem (Bare crisp VNT mark, zero box or glow) */}
          <div className="hidden lg:flex lg:items-center lg:justify-end">
            <img
              src="/vnt-logo.png"
              alt="Verve Nova CX & BPO Brand Mark"
              className="h-52 w-52 object-contain"
            />
          </div>
        </div>

        {/* 4-Column Structured Footer Links */}
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Pages */}
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-white/40 uppercase">
              Pages
            </p>
            <ul className="mt-5 space-y-2.5 text-[15px] font-medium text-white/85">
              <li>
                <Link href="/" className="transition-colors hover:text-[#38bdf8]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-[#38bdf8]">
                  About us
                </Link>
              </li>
              <li>
                <Link href="/case-studies" className="transition-colors hover:text-[#38bdf8]">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition-colors hover:text-[#38bdf8]">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/operations" className="transition-colors hover:text-[#38bdf8]">
                  Operations
                </Link>
              </li>
              <li>
                <Link href="/blog" className="transition-colors hover:text-[#38bdf8]">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Capabilities & Noida Hubs (with colored dots) */}
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-white/40 uppercase">
              Capabilities &amp; Hubs
            </p>
            <ul className="mt-5 space-y-2.5 text-[15px] font-medium text-white/85">
              {CAPABILITY_AND_HUB_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                  >
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: item.dot }}
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Desks */}
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-white/40 uppercase">
              Desks &amp; Connect
            </p>
            <ul className="mt-5 space-y-2.5 text-[14px] font-medium text-white/85">
              {PARENT_BRAND.departmentEmails.map((item) => (
                <li key={item.email} className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-white/40">{item.role}</span>
                  <a
                    href={`mailto:${item.email}`}
                    className="transition-colors hover:text-[#38bdf8]"
                  >
                    {item.email}
                  </a>
                </li>
              ))}
              <li className="pt-1.5">
                <a
                  href={PARENT_BRAND.phoneHref}
                  className="transition-colors hover:text-[#38bdf8]"
                >
                  {PARENT_BRAND.phone}
                </a>
              </li>
              <li className="flex flex-wrap items-center gap-4">
                <a
                  href={PARENT_BRAND.parentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-white/65 transition-colors hover:text-white"
                >
                  vervenovatech.com
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://www.linkedin.com/company/verve-nova-cx/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-white/65 transition-colors hover:text-[#38bdf8]"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://www.outsourceaccelerator.com/company/verve-nova-cx-verve-nova-technologies/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-white/65 transition-colors hover:text-[#38bdf8]"
                >
                  Outsource Accelerator
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li className="pt-1">
                <div
                  className="[&_a]:inline-flex [&_a]:items-center [&_a]:rounded-lg [&_a]:bg-white/95 [&_a]:px-2.5 [&_a]:py-1.5 [&_a]:opacity-90 [&_a]:transition-opacity [&_a:hover]:opacity-100 [&_img]:h-5 [&_img]:w-auto"
                  dangerouslySetInnerHTML={{
                    __html: `<a href="https://techbehemoths.com/company/verve-nova-technologies-vnt" target="_blank" rel="noopener" data-techbehemoths-verification><img src="https://cdn.techbehemoths.com/public/static/validation/tb-verified-logo.svg" alt="TechBehemoths Verification" /></a>`,
                  }}
                />
              </li>
            </ul>
          </div>

          {/* Column 4: Studio Description + Back to top */}
          <div className="flex flex-col justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-white/40 uppercase">
                Studio
              </p>
              <p className="mt-5 text-[13.5px] leading-relaxed text-white/60">
                Verve Nova CX &amp; BPO — managed customer support, bilingual
                voice/WhatsApp care, and SaaS Tier-1/Tier-2 pods in{" "}
                {PARENT_BRAND.location} under{" "}
                <span className="text-white/85">{PARENT_BRAND.name}</span>{" "}
                (MSME: {PARENT_BRAND.msmeId}).
              </p>
            </div>

            <div>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-white transition-colors hover:text-[#38bdf8]"
              >
                <span>Back to top</span>
                <ArrowUp className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width Oversized Wordmark */}
        <div className="select-none overflow-hidden pt-2 pb-6">
          <p className="w-full text-center text-[clamp(3.25rem,12.2vw,10.8rem)] leading-[0.86] font-black tracking-[-0.055em] uppercase">
            <span className="text-white">VERVE</span>
            <span className="bg-gradient-to-r from-[#0088ff] via-[#2563eb] to-[#7c3aed] bg-clip-text text-transparent">
              NOVA.CX
            </span>
          </p>
        </div>

        {/* Bottom Micro Legal & Discovery Row */}
        <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-6 font-mono text-[11px] tracking-[0.06em] text-white/45 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PARENT_BRAND.name.toUpperCase()} — MANAGED CX &amp; BPO
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/locations/customer-support-outsourcing-noida" className="hover:text-white">
              Customer Support Noida
            </Link>
            <Link href="/locations/d2c-ecommerce-bpo-delhi-ncr" className="hover:text-white">
              D2C CX Delhi NCR
            </Link>
            <Link href="/feed.xml" className="hover:text-white">
              RSS
            </Link>
            <Link href="/llms.txt" className="hover:text-white">
              llms.txt
            </Link>
            <Link href="/privacy" className="hover:text-white">
              Privacy &amp; NDA
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
