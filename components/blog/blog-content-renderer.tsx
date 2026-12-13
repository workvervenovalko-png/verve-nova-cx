"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Calendar, Check, Clock, Share2 } from "lucide-react";
import { CxBlogPost } from "@/lib/cx-blogs-data";

function renderInline(text: string): React.ReactNode {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);
  return parts.map((part, i) => {
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      const isInternal = href.startsWith("/");
      return isInternal ? (
        <Link
          key={i}
          href={href}
          className="font-medium text-[#2563eb] underline underline-offset-4 hover:text-[#7c3aed]"
        >
          {label}
        </Link>
      ) : (
        <a
          key={i}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[#2563eb] underline underline-offset-4 hover:text-[#7c3aed]"
        >
          {label}
        </a>
      );
    }

    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-[#111114]">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={i}
          className="rounded-md bg-[#f0f2f8] px-1.5 py-0.5 font-mono text-[0.88em] text-[#1d4ed8]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={i} className="italic text-[#4c4e57]">
          {part.slice(1, -1)}
        </em>
      );
    }

    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

function renderMarkdown(content: string): React.ReactNode[] {
  const lines = content.trim().split("\n");
  const elements: React.ReactNode[] = [];
  let tableBuffer: string[] = [];
  let inCodeBlock = false;
  let codeLines: string[] = [];

  const flushTable = (keyPrefix: number) => {
    if (tableBuffer.length < 2) {
      tableBuffer = [];
      return;
    }
    const rows = tableBuffer.map((row) =>
      row
        .split("|")
        .slice(1, -1)
        .map((c) => c.trim())
    );
    const header = rows[0] || [];
    const body = rows.slice(2);
    elements.push(
      <div
        key={`table-${keyPrefix}`}
        className="my-8 overflow-x-auto rounded-2xl border border-black/[0.08] bg-white"
      >
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-black/[0.08] bg-[#f5f6fa]">
              {header.map((cell, idx) => (
                <th
                  key={idx}
                  className="px-4 py-3 text-xs font-semibold tracking-wider text-[#111114] uppercase"
                >
                  {renderInline(cell)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-black/[0.06]">
            {body.map((row, rIdx) => (
              <tr key={rIdx} className="hover:bg-[#fafafc]">
                {row.map((cell, cIdx) => (
                  <td key={cIdx} className="px-4 py-3 text-[#4c4e57]">
                    {renderInline(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
    tableBuffer = [];
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();

    if (line.startsWith("```")) {
      flushTable(idx);
      if (inCodeBlock) {
        elements.push(
          <pre
            key={`code-${idx}`}
            className="my-6 overflow-x-auto rounded-2xl bg-[#0d0d10] p-5 font-mono text-xs leading-relaxed text-white/90"
          >
            <code>{codeLines.join("\n")}</code>
          </pre>
        );
        codeLines = [];
        inCodeBlock = false;
      } else {
        inCodeBlock = true;
      }
      return;
    }

    if (inCodeBlock) {
      codeLines.push(rawLine);
      return;
    }

    if (line.startsWith("|") && line.endsWith("|")) {
      tableBuffer.push(line);
      return;
    }
    flushTable(idx);

    if (!line) return;

    if (line === "---") {
      elements.push(<hr key={`hr-${idx}`} className="my-8 border-black/[0.08]" />);
      return;
    }

    if (line.startsWith("## ")) {
      elements.push(
        <h2
          key={`h2-${idx}`}
          className="mt-10 mb-4 text-2xl font-medium tracking-[-0.025em] text-[#111114] sm:text-[28px]"
        >
          {renderInline(line.slice(3))}
        </h2>
      );
      return;
    }

    if (line.startsWith("### ")) {
      elements.push(
        <h3
          key={`h3-${idx}`}
          className="mt-7 mb-2.5 text-lg font-medium tracking-[-0.015em] text-[#111114] sm:text-xl"
        >
          {renderInline(line.slice(4))}
        </h3>
      );
      return;
    }

    if (line.startsWith("- ")) {
      elements.push(
        <div key={`li-${idx}`} className="my-2 flex items-start gap-3 text-[15.5px] leading-relaxed text-[#4c4e57]">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563eb]" />
          <div>{renderInline(line.slice(2))}</div>
        </div>
      );
      return;
    }

    const orderedMatch = line.match(/^(\d+)\.\s+(.*)$/);
    if (orderedMatch) {
      elements.push(
        <div key={`ol-${idx}`} className="my-2.5 flex items-start gap-3 text-[15.5px] leading-relaxed text-[#4c4e57]">
          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#eff6ff] font-mono text-[11px] font-semibold text-[#1d4ed8]">
            {orderedMatch[1]}
          </span>
          <div>{renderInline(orderedMatch[2])}</div>
        </div>
      );
      return;
    }

    elements.push(
      <p key={`p-${idx}`} className="my-4 text-[16px] leading-[1.75] text-[#4c4e57]">
        {renderInline(line)}
      </p>
    );
  });

  flushTable(lines.length + 1);
  return elements;
}

export function BlogContentRenderer({ post }: { post: CxBlogPost }) {
  const [copied, setCopied] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure in restricted contexts
    }
  };

  const formattedDate = (() => {
    try {
      return new Date(post.createdAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    } catch {
      return "";
    }
  })();

  return (
    <article className="relative pt-28 pb-24 sm:pt-36">
      {/* Top Scroll Progress */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-50 h-0.5 origin-left bg-gradient-to-r from-[#0088ff] via-[#2563eb] to-[#7c3aed]"
      />

      <div className="mx-auto max-w-[860px] px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-medium text-[#111114] transition-colors hover:border-black/25"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All CX Guides
          </Link>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-medium text-[#111114] transition-colors hover:border-black/25"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                Link copied
              </>
            ) : (
              <>
                <Share2 className="h-3.5 w-3.5" />
                Share guide
              </>
            )}
          </button>
        </div>

        {/* Meta + Headline */}
        <div className="mt-8">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#686a73]">
            <span className="rounded-full bg-[#eff6ff] px-3 py-1 font-medium text-[#1d4ed8]">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {formattedDate}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {post.readTime}
            </span>
          </div>

          <h1 className="mt-5 text-3xl font-normal tracking-[-0.03em] text-[#111114] sm:text-5xl sm:leading-[1.08]">
            {post.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#4c4e57] sm:text-lg">
            {post.excerpt}
          </p>
        </div>

        {/* Custom Generated Thumbnail */}
        <div className="mt-9 overflow-hidden rounded-[26px] border border-black/[0.08] bg-white shadow-[0_24px_60px_-28px_rgba(17,17,20,0.16)]">
          <img
            src={post.coverImage}
            alt={post.title}
            className="h-auto w-full object-cover"
          />
        </div>

        {/* Body Content */}
        <div className="mt-10">{renderMarkdown(post.content)}</div>

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="mt-12 flex flex-wrap gap-2 border-t border-black/[0.08] pt-8">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-xs text-[#4c4e57]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Scoping CTA Card */}
        <div className="mt-12 rounded-[28px] border border-black/[0.08] bg-white p-7 sm:p-9">
          <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#2563eb] uppercase">
            Verve Nova CX · Noida, Delhi NCR
          </p>
          <h2 className="mt-2 text-2xl font-normal tracking-[-0.02em] text-[#111114]">
            Need a dedicated 1 to 5+ seat CX or BPO pod?
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#4c4e57]">
            Test workflow fit with a scoped 1-week paid pilot across WhatsApp
            Business, voice, email, and Tier-1/Tier-2 technical support under
            mutual NDA.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="btn-cobalt inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white"
            >
              Scope a CX Pod
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center rounded-full border border-black/10 bg-[#fafafc] px-5 py-3 text-sm text-[#111114] transition-colors hover:border-black/25"
            >
              View Capabilities &amp; Pricing
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
