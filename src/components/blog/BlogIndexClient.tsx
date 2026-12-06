"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import type { BlogArticle, BlogCategory } from "@/data/blog/types";
import { PIXVARSE_BRAND } from "@/data/brand";

interface BlogIndexClientProps {
  articles: BlogArticle[];
  categories: BlogCategory[];
  activeCategory?: BlogCategory;
}

function formatDate(iso: string): string {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function BlogIndexClient({
  articles,
  categories,
  activeCategory,
}: BlogIndexClientProps) {
  const [query, setQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const featuredArticle = useMemo(() => {
    if (activeCategory) return articles[0];
    return articles.find((a) => a.featured) || articles[0];
  }, [articles, activeCategory]);

  const allTopics = useMemo(() => {
    const counts = new Map<string, number>();
    for (const a of articles) {
      for (const t of a.tags) {
        counts.set(t, (counts.get(t) || 0) + 1);
      }
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([tag]) => tag);
  }, [articles]);

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (selectedTag && !a.tags.includes(selectedTag)) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q)) ||
        a.primaryKeyword.toLowerCase().includes(q)
      );
    });
  }, [articles, query, selectedTag]);

  const gridArticles = useMemo(() => {
    if (query.trim() || selectedTag) return filteredArticles;
    return filteredArticles.filter((a) => a.slug !== featuredArticle?.slug);
  }, [filteredArticles, featuredArticle, query, selectedTag]);

  const getCategoryName = (slug: string) =>
    categories.find((c) => c.slug === slug)?.name || slug;

  return (
    <main className="bg-light-950 text-dark-950 min-h-screen overflow-x-clip">
      {/* Editorial Hero */}
      <section className="border-b border-black/10 pt-32 pb-14 md:pt-40 md:pb-20">
        <div className="mx-auto w-[calc(100%-var(--site--margin,1.5rem)*2)] max-w-[90rem]">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-brand-600">
                <span>Pixvarse Editorial</span>
                {activeCategory && (
                  <>
                    <span aria-hidden="true">/</span>
                    <span>{activeCategory.name}</span>
                  </>
                )}
              </div>
              <h1 className="text-4xl font-normal tracking-tight text-dark-950 sm:text-5xl md:text-6xl leading-[1.06]">
                {activeCategory
                  ? activeCategory.name
                  : "Engineering, product & AI perspectives."}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-dark-600 sm:text-lg">
                {activeCategory
                  ? activeCategory.description
                  : "Deep technical guides and strategic essays on web architecture, SaaS engineering, AI automation, and conversion-focused design—written for founders and decision-makers."}
              </p>
            </div>

            {/* Search Input */}
            <div className="w-full lg:w-80">
              <label htmlFor="blog-search" className="sr-only">
                Search articles
              </label>
              <div className="relative">
                <input
                  id="blog-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search articles, topics..."
                  className="h-11 w-full border border-black/15 bg-white px-4 text-sm text-dark-950 placeholder:text-dark-400 focus:border-brand-600 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Category Navigation */}
          <nav
            aria-label="Blog categories"
            className="mt-10 flex flex-wrap items-center gap-2 border-t border-black/10 pt-6"
          >
            <Link
              href="/blog"
              className={`inline-flex h-9 items-center px-4 text-sm font-medium transition-colors ${
                !activeCategory
                  ? "bg-dark-950 text-light-950"
                  : "border border-black/12 bg-white text-dark-700 hover:border-dark-950"
              }`}
            >
              All Articles ({articles.length})
            </Link>
            {categories.map((cat) => {
              const isActive = activeCategory?.slug === cat.slug;
              return (
                <Link
                  key={cat.slug}
                  href={`/blog/category/${cat.slug}`}
                  className={`inline-flex h-9 items-center px-4 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-dark-950 text-light-950"
                      : "border border-black/12 bg-white text-dark-700 hover:border-dark-950"
                  }`}
                >
                  {cat.name}
                </Link>
              );
            })}
          </nav>

          {/* Featured Topics */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-medium uppercase tracking-wider text-dark-500">
              Topics:
            </span>
            {allTopics.map((tag) => {
              const active = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(active ? null : tag)}
                  className={`cursor-pointer px-2.5 py-1 text-xs transition-colors ${
                    active
                      ? "bg-brand-600 text-white"
                      : "bg-black/5 text-dark-600 hover:bg-black/10"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Story Composition */}
      {featuredArticle && !query.trim() && !selectedTag && (
        <section
          aria-label="Featured article"
          className="border-b border-black/10 py-12 md:py-16"
        >
          <div className="mx-auto w-[calc(100%-var(--site--margin,1.5rem)*2)] max-w-[90rem]">
            <Link
              href={`/blog/${featuredArticle.slug}`}
              className="group grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-7 overflow-hidden border border-black/10 bg-dark-950">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featuredArticle.coverImage}
                  alt={featuredArticle.coverAlt}
                  className="aspect-[1200/630] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
                />
              </div>

              <div className="lg:col-span-5 space-y-5">
                <div className="flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-wider text-brand-600">
                  <span>Featured</span>
                  <span aria-hidden="true">·</span>
                  <span>{getCategoryName(featuredArticle.categorySlug)}</span>
                </div>

                <h2 className="text-2xl font-normal tracking-tight text-dark-950 transition-colors group-hover:text-brand-600 sm:text-3xl md:text-4xl leading-[1.15]">
                  {featuredArticle.title}
                </h2>

                <p className="text-base leading-relaxed text-dark-600">
                  {featuredArticle.excerpt}
                </p>

                <div className="flex items-center gap-3 pt-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={PIXVARSE_BRAND.founder.image}
                    alt={PIXVARSE_BRAND.founder.name}
                    className="h-9 w-9 rounded-full object-cover object-top border border-black/10"
                  />
                  <div className="text-xs text-dark-600">
                    <span className="block font-medium text-dark-950">
                      {PIXVARSE_BRAND.founder.name}
                    </span>
                    <span>
                      {formatDate(featuredArticle.publishedAt)} ·{" "}
                      {featuredArticle.readingTimeMinutes} min read
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Articles Grid */}
      <section aria-label="Latest articles" className="py-14 md:py-20">
        <div className="mx-auto w-[calc(100%-var(--site--margin,1.5rem)*2)] max-w-[90rem]">
          {gridArticles.length === 0 ? (
            <div className="border border-black/10 bg-white p-10 text-center">
              <p className="text-lg text-dark-800">
                No articles matched your search criteria.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedTag(null);
                }}
                className="mt-4 inline-flex h-10 cursor-pointer items-center bg-dark-950 px-5 text-sm font-medium text-light-950"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {gridArticles.map((article) => (
                <article
                  key={article.slug}
                  className="group flex flex-col justify-between border-b border-black/10 pb-8"
                >
                  <Link
                    href={`/blog/${article.slug}`}
                    className="block space-y-4"
                  >
                    <div className="overflow-hidden border border-black/10 bg-dark-950">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={article.coverImage}
                        alt={article.coverAlt}
                        loading="lazy"
                        className="aspect-[1200/630] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                      />
                    </div>

                    <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-brand-600">
                      <span>{getCategoryName(article.categorySlug)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-dark-500">
                        {article.readingTimeMinutes} min read
                      </span>
                    </div>

                    <h3 className="text-xl font-medium tracking-tight text-dark-950 transition-colors group-hover:text-brand-600 leading-snug">
                      {article.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-dark-600 line-clamp-3">
                      {article.excerpt}
                    </p>
                  </Link>

                  <div className="mt-5 flex items-center justify-between pt-2 text-xs text-dark-500">
                    <span>{PIXVARSE_BRAND.founder.name}</span>
                    <span>{formatDate(article.publishedAt)}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Editorial Author & Consultation Band */}
      <section className="bg-dark-950 text-light-950 py-16 md:py-20">
        <div className="mx-auto w-[calc(100%-var(--site--margin,1.5rem)*2)] max-w-[90rem]">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 flex items-center gap-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PIXVARSE_BRAND.founder.image}
                alt={PIXVARSE_BRAND.founder.imageAlt}
                className="h-20 w-20 shrink-0 rounded-full object-cover object-top border border-white/20"
              />
              <div className="space-y-1.5">
                <p className="text-xs font-medium uppercase tracking-widest text-brand-400">
                  Written &amp; Curated By
                </p>
                <p className="text-xl font-medium text-white">
                  {PIXVARSE_BRAND.founder.name} — {PIXVARSE_BRAND.founder.fullTitle}
                </p>
                <p className="max-w-xl text-sm text-light-600">
                  {PIXVARSE_BRAND.founder.bio}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
              <Link
                href="/contact"
                className="inline-flex h-11 items-center gap-3 bg-light-950 px-5 text-sm font-medium text-dark-950 transition-colors hover:bg-light-800"
              >
                <span>Discuss your project</span>
                <span aria-hidden="true">→</span>
              </Link>
              <a
                href={PIXVARSE_BRAND.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center border border-white/20 px-5 text-sm font-medium text-light-950 transition-colors hover:border-white/50"
              >
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
