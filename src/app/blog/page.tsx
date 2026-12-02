"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, Search } from "lucide-react";
import { BLOG_ARTICLES } from "@/data/resources";
import { PIXVARSE_BRAND } from "@/data/brand";
import { EditorialTextReveal } from "@/components/motion/EditorialTextReveal";
import { CinematicImageReveal } from "@/components/motion/CinematicImageReveal";

const TAGS = [
  "ALL",
  "WORDPRESS ENGINEERING",
  "PERFORMANCE & SEO",
  "WOOCOMMERCE",
  "SOFTWARE ARCHITECTURE",
  "TECHNICAL SEO",
  "AGENCY PARTNERSHIPS",
] as const;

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
            <EditorialTextReveal as="h1" immediate className="text-4xl font-normal tracking-[-0.03em] sm:text-5xl">
              Pixvarse Insights
            </EditorialTextReveal>
          </div>
          <div className="lg:col-span-6">
            <p className="text-sm leading-relaxed text-zinc-600 lg:text-right">
              Practical engineering notes on custom WordPress themes, Elementor &amp; Divi 5, WooCommerce, Next.js, Laravel, and Technical SEO by Founder &amp; CEO Juel Rahman.
            </p>
          </div>
        </div>

        {/* Featured Hero Bento */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Link
            href={`/blog/${featured.slug}`}
            className="group relative flex min-h-[360px] flex-col justify-between overflow-hidden border border-black/10 bg-[#171719] p-8 text-white transition-transform hover:-translate-y-0.5 lg:col-span-7"
          >
            <img
              src={featured.coverImage}
              alt={featured.title}
              width={720}
              height={405}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171719] via-[#171719]/75 to-transparent" />
            <div className="relative z-10">
              <span className="inline-block border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white">
                {featured.tag}
              </span>
              <h2 className="mt-5 max-w-xl text-2xl font-normal leading-snug tracking-tight text-white sm:text-3xl">
                {featured.title}
              </h2>
            </div>
            <div className="relative z-10">
              <p className="max-w-lg text-sm leading-relaxed text-zinc-300">{featured.excerpt}</p>
              <div className="mt-6 flex items-center justify-between text-xs text-zinc-300">
                <span className="font-medium text-white">{featured.author}</span>
                <span>{featured.publishedAt}</span>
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
                  <span>{post.readTime}</span>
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
          {filtered.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="group flex flex-col justify-between border border-black/10 bg-white transition-colors hover:border-black/30"
            >
              <div>
                <CinematicImageReveal parallax direction="up" className="border-b border-black/10">
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    width={640}
                    height={340}
                    loading="lazy"
                    className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </CinematicImageReveal>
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
                <span>{article.author}</span>
                <span className="inline-flex items-center gap-1 font-medium text-[#171719]">
                  Read <ArrowRight strokeWidth={1.65} className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Direct Dispatch Note Box */}
        <div className="mt-16 border border-black/10 bg-white p-8 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-widest text-[#5b5bf6]">
                ENGINEERING UPDATES
              </p>
              <h2 className="mt-2 text-2xl font-normal tracking-tight">
                WordPress, Next.js &amp; Technical SEO Playbooks
              </h2>
              <p className="mt-1 text-sm text-zinc-600">
                Frontend preview signup — or email{" "}
                <a href={PIXVARSE_BRAND.contact.mailtoPrimary} className="underline">
                  {PIXVARSE_BRAND.contact.primaryEmail}
                </a>{" "}
                for direct technical consultation.
              </p>
            </div>
            <div className="lg:col-span-6">
              {subscribed ? (
                <div className="flex items-center justify-between gap-2 border border-emerald-500/30 bg-emerald-50 p-4 text-sm text-emerald-800">
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>Recorded locally ({newsletterEmail}).</span>
                  </span>
                  <a
                    href={`${PIXVARSE_BRAND.contact.mailtoPrimary}?subject=${encodeURIComponent("Pixvarse Engineering Updates Request")}`}
                    className="inline-flex items-center gap-1 text-xs font-medium underline"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Confirm via email</span>
                  </a>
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
