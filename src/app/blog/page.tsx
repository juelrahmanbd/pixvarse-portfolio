"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Search } from "lucide-react";
import { BLOG_ARTICLES } from "@/data/resources";

const TAGS = ["ALL", "SAAS", "WEB DESIGN", "DEVELOPMENT", "CRO", "MIGRATION"] as const;

export default function BlogListingPage() {
  const [activeTag, setActiveTag] = useState<string>("ALL");
  const [search, setSearch] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const featured = BLOG_ARTICLES[0];
  const secondary = BLOG_ARTICLES.slice(1, 3);

  const filtered = BLOG_ARTICLES.filter((a) => {
    const tagMatch = activeTag === "ALL" || a.tag === activeTag;
    const queryMatch =
      !search.trim() ||
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(search.toLowerCase());
    return tagMatch && queryMatch;
  });

  return (
    <div className="bg-[#fafafa] pt-36 pb-24 text-[#171719]">
      <div className="grafit-shell">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h1 className="text-4xl font-normal tracking-[-0.03em] sm:text-5xl">Blog</h1>
          </div>
          <div className="lg:col-span-6">
            <p className="text-sm leading-relaxed text-zinc-600 lg:text-right">
              B2B SaaS website insights for growth teams. Practical advice on design, website development, conversion, Webflow, content strategy, SEO, and AI search.
            </p>
          </div>
        </div>

        {/* Featured Hero Bento (matching ref-blog.png) */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Link
            href={`/blog/${featured.slug}`}
            className="group flex min-h-[360px] flex-col justify-between border border-black/10 bg-gradient-to-br from-[#f3f4ff] via-[#dde1ff] to-[#c4cbff] p-8 transition-transform hover:-translate-y-0.5 lg:col-span-7"
          >
            <div>
              <span className="inline-block border border-black/15 bg-white/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider">
                {featured.tag}
              </span>
              <h2 className="mt-5 max-w-xl text-2xl font-normal leading-snug tracking-tight sm:text-3xl">
                {featured.title}
              </h2>
            </div>
            <div>
              <p className="max-w-lg text-sm leading-relaxed text-zinc-700">{featured.excerpt}</p>
              <div className="mt-6 flex items-center justify-between text-xs text-zinc-600">
                <span className="font-medium text-[#171719]">{featured.author}</span>
                <span>{featured.date}</span>
              </div>
            </div>
          </Link>

          <div className="flex flex-col gap-6 lg:col-span-5">
            {secondary.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-1 flex-col justify-between border border-black/10 bg-white p-7 transition-colors hover:border-black/30"
              >
                <div>
                  <span className="inline-block border border-black/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-600">
                    {post.tag}
                  </span>
                  <h2 className="mt-4 text-xl font-normal leading-snug group-hover:text-[#5b5bf6]">
                    {post.title}
                  </h2>
                </div>
                <div className="mt-6 flex items-center justify-between text-xs text-zinc-500">
                  <span>{post.author}</span>
                  <span>{post.date}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Filter + Search Bar */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-y border-black/10 py-5">
          <div className="flex flex-wrap gap-2">
            {TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveTag(tag)}
                className={`cursor-pointer border px-3.5 py-2 font-mono text-[11px] uppercase transition-colors ${
                  activeTag === tag
                    ? "border-[#171719] bg-[#171719] text-white"
                    : "border-black/15 bg-white text-zinc-700 hover:border-black/40"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search insights..."
              aria-label="Search blog insights"
              className="w-full border border-black/15 bg-white py-2 pl-9 pr-3 text-xs outline-none focus:border-[#5b5bf6]"
            />
          </div>
        </div>

        {/* Articles Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article, idx) => {
            const coverList = [
              "/assets/blog/saas-pages.svg",
              "/assets/blog/saas-agencies.svg",
              "/assets/blog/webflow-design.svg",
              "/assets/blog/b2b-webflow.svg",
              "/assets/blog/migration-guide.svg",
              "/assets/blog/cro-growth.svg",
            ];
            const cover = coverList[idx % coverList.length];
            return (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="group flex flex-col justify-between border border-black/10 bg-white transition-colors hover:border-black/30"
              >
                <div>
                  <div className="overflow-hidden border-b border-black/10">
                    <img
                      src={cover}
                      alt={article.title}
                      width={640}
                      height={340}
                      loading="lazy"
                      className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      <span className="border border-black/10 px-2 py-0.5">{article.tag}</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="mt-4 text-xl font-normal leading-snug text-[#171719] group-hover:text-[#5b5bf6]">
                      {article.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600">{article.excerpt}</p>
                  </div>
                </div>
                <div className="mx-6 mb-6 flex items-center justify-between border-t border-black/10 pt-4 text-xs text-zinc-500">
                  <span>{article.date}</span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#171719]">
                    Read <ArrowRight strokeWidth={1.65} className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Simulated Local Newsletter Box */}
        <div className="mt-16 border border-black/10 bg-white p-8 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-widest text-[#5b5bf6]">
                NEWSLETTER
              </p>
              <h2 className="mt-2 text-2xl font-normal tracking-tight">
                Weekly B2B growth & Webflow playbooks
              </h2>
              <p className="mt-1 text-sm text-zinc-600">
                Local demonstration signup — no external mailing list is triggered.
              </p>
            </div>
            <div className="lg:col-span-6">
              {subscribed ? (
                <div className="flex items-center gap-2 border border-emerald-500/30 bg-emerald-50 p-4 text-sm text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>Subscribed locally ({newsletterEmail})!</span>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (newsletterEmail.includes("@")) setSubscribed(true);
                  }}
                  className="flex flex-col gap-3 sm:flex-row"
                >
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="flex-1 border border-black/15 px-4 py-3 text-sm outline-none focus:border-[#5b5bf6]"
                  />
                  <button
                    type="submit"
                    className="cursor-pointer bg-[#171719] px-6 py-3 text-sm font-medium text-white hover:bg-[#27272a]"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
