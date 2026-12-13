import React from "react";
import Link from "next/link";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";
import { BlurReveal, ScaleBlurCard } from "@/components/motion-primitives";
import { CxBlogPost } from "@/lib/cx-blogs-data";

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

export function LatestBlogsSection({ posts }: { posts: CxBlogPost[] }) {
  const topThree = posts.slice(0, 3);
  if (topThree.length === 0) return null;

  return (
    <section
      id="insights"
      className="border-t border-black/[0.06] bg-[#fafafc] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <BlurReveal>
            <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#7c7e88] uppercase">
              Latest CX &amp; Noida BPO Insights
            </p>
            <h2 className="mt-3 text-[32px] leading-[1.1] font-normal tracking-[-0.03em] text-[#111114] sm:text-[42px]">
              Playbooks from our{" "}
              <span className="bg-gradient-to-r from-[#0088ff] via-[#2563eb] to-[#7c3aed] bg-clip-text text-transparent">
                daily dispatch.
              </span>
            </h2>
          </BlurReveal>

          <BlurReveal delay={0.08}>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-medium text-[#111114] transition-all hover:border-[#2563eb]/40 hover:text-[#2563eb]"
            >
              View all articles
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </BlurReveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {topThree.map((post, idx) => (
            <ScaleBlurCard key={post.slug} delay={idx * 0.06}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-black/[0.08] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#2563eb]/35 hover:shadow-[0_20px_50px_-22px_rgba(37,99,235,0.22)]"
              >
                <div className="aspect-[1200/630] w-full overflow-hidden border-b border-black/[0.06] bg-[#f4f5f8]">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[#686a73]">
                    <span className="rounded-full bg-[#eff6ff] px-3 py-1 text-[#1d4ed8]">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg leading-snug font-medium tracking-[-0.02em] text-[#111114] transition-colors group-hover:text-[#2563eb]">
                    {post.title}
                  </h3>

                  <p className="mt-2 line-clamp-3 flex-1 text-[13.5px] leading-relaxed text-[#5c5e68]">
                    {post.excerpt}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-black/[0.06] pt-4 text-xs text-[#686a73]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatDate(post.createdAt)}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-[#111114] transition-colors group-hover:text-[#2563eb]">
                      Read
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </ScaleBlurCard>
          ))}
        </div>
      </div>
    </section>
  );
}
