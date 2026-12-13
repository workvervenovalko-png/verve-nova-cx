"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Calendar, Clock, Search } from "lucide-react";
import { CxBlogPost } from "@/lib/cx-blogs-data";

const CATEGORIES = [
  "All",
  "Noida BPO",
  "D2C & E-Commerce CX",
  "Tech Support L1/L2",
  "Back-Office Ops",
  "White-Label Pods",
];

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

export function BlogArchiveClient({ initialBlogs }: { initialBlogs: CxBlogPost[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredBlogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return initialBlogs.filter((blog) => {
      const matchesQuery =
        !q ||
        blog.title.toLowerCase().includes(q) ||
        blog.excerpt.toLowerCase().includes(q) ||
        blog.category.toLowerCase().includes(q) ||
        blog.tags.some((t) => t.toLowerCase().includes(q));

      const matchesCategory =
        selectedCategory === "All" ||
        blog.category.toLowerCase() === selectedCategory.toLowerCase();

      return matchesQuery && matchesCategory;
    });
  }, [initialBlogs, searchQuery, selectedCategory]);

  return (
    <div className="mx-auto max-w-[1160px]">
      <div className="mb-14">
        <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#686a73] uppercase">
          CX Playbooks &amp; Noida BPO Dispatch
        </p>
        <h1 className="mt-4 max-w-4xl text-4xl font-normal tracking-[-0.035em] text-[#111114] sm:text-6xl sm:leading-[1.04]">
          Customer operations{" "}
          <span className="bg-gradient-to-r from-[#0088ff] via-[#2563eb] to-[#7c3aed] bg-clip-text text-transparent">
            insights &amp; guides
          </span>
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4c4e57] sm:text-lg">
          Practical guides on BPO outsourcing in Noida, D2C WhatsApp &amp; COD
          support workflows, Tier-1/Tier-2 tech desks, and lean dedicated pods.
        </p>

        {/* Search Input */}
        <div className="relative mt-8 max-w-xl">
          <Search className="pointer-events-none absolute top-1/2 left-5 h-4 w-4 -translate-y-1/2 text-[#686a73]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Noida BPO, COD calling, Zendesk, WhatsApp CX..."
            className="h-12 w-full rounded-full border border-black/10 bg-white pr-6 pl-12 text-sm text-[#111114] placeholder:text-[#8b8e98] shadow-xs transition-colors focus:border-[#2563eb] focus:outline-none"
          />
        </div>

        {/* Category Pills */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-all ${
                  active
                    ? "bg-[#111114] text-white shadow-xs"
                    : "border border-black/10 bg-white text-[#4c4e57] hover:border-black/30 hover:text-[#111114]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {filteredBlogs.length === 0 ? (
        <div className="mx-auto max-w-lg rounded-3xl border border-black/[0.08] bg-white p-10 text-center">
          <BookOpen className="mx-auto mb-3 h-9 w-9 text-[#686a73]" />
          <h2 className="text-lg font-medium text-[#111114]">No matching articles found</h2>
          <p className="mt-1 text-sm text-[#686a73]">
            Try clearing your search or selecting All categories.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredBlogs.map((blog) => (
            <Link
              key={blog.slug}
              href={`/blog/${blog.slug}`}
              className="group flex flex-col overflow-hidden rounded-[26px] border border-black/[0.08] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#2563eb]/35 hover:shadow-[0_20px_50px_-20px_rgba(37,99,235,0.2)]"
            >
              <div className="aspect-[1200/630] w-full overflow-hidden border-b border-black/[0.06] bg-[#f4f5f8]">
                <img
                  src={blog.coverImage}
                  alt={blog.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-[#686a73]">
                  <span className="rounded-full bg-[#eff6ff] px-3 py-1 text-[#1d4ed8]">
                    {blog.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {blog.readTime}
                  </span>
                </div>

                <h2 className="mt-4 text-xl font-medium tracking-[-0.02em] text-[#111114] transition-colors group-hover:text-[#2563eb]">
                  {blog.title}
                </h2>

                <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-[#4c4e57]">
                  {blog.excerpt}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-black/[0.06] pt-4 text-xs text-[#686a73]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {formatDate(blog.createdAt)}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#111114] transition-colors group-hover:text-[#2563eb]">
                    Read guide
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
