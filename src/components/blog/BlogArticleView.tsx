"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { BlogArticle, BlogCategory } from "@/data/blog/types";
import { PIXVARSE_BRAND } from "@/data/brand";

interface BlogArticleViewProps {
  article: BlogArticle;
  category: BlogCategory;
  relatedArticles: BlogArticle[];
}

function formatDate(iso: string): string {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function BlogArticleView({
  article,
  category,
  relatedArticles,
}: BlogArticleViewProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <main className="bg-light-950 text-dark-950 min-h-screen overflow-x-clip">
      {/* Article Header */}
      <header className="border-b border-black/10 pt-32 pb-12 md:pt-40 md:pb-16">
        <div className="mx-auto w-[calc(100%-var(--site--margin,1.5rem)*2)] max-w-[90rem]">
          <div className="mx-auto max-w-4xl space-y-6">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-wider text-dark-500"
            >
              <Link href="/" className="hover:text-dark-950 transition-colors">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/blog" className="hover:text-dark-950 transition-colors">
                Blog
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href={`/blog/category/${category.slug}`}
                className="text-brand-600 hover:underline"
              >
                {category.name}
              </Link>
            </nav>

            <h1 className="text-3xl font-normal tracking-tight text-dark-950 sm:text-4xl md:text-5xl leading-[1.1]">
              {article.title}
            </h1>

            <p className="text-lg leading-relaxed text-dark-600">
              {article.excerpt}
            </p>

            {/* Author & Meta Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-6">
              <div className="flex items-center gap-3.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={PIXVARSE_BRAND.founder.image}
                  alt={PIXVARSE_BRAND.founder.imageAlt}
                  className="h-11 w-11 rounded-full object-cover object-top border border-black/10"
                />
                <div>
                  <p className="text-sm font-medium text-dark-950">
                    {PIXVARSE_BRAND.founder.name}
                  </p>
                  <p className="text-xs text-dark-500">
                    {PIXVARSE_BRAND.founder.fullTitle} ·{" "}
                    <time dateTime={article.publishedAt}>
                      {formatDate(article.publishedAt)}
                    </time>{" "}
                    · {article.readingTimeMinutes} min read
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex h-9 cursor-pointer items-center gap-2 border border-black/15 bg-white px-3.5 text-xs font-medium text-dark-800 transition-colors hover:border-dark-950"
              >
                <span>{copied ? "Link copied" : "Share / Copy link"}</span>
              </button>
            </div>
          </div>

          {/* Cover Image */}
          <div className="mx-auto mt-10 max-w-5xl overflow-hidden border border-black/10 bg-dark-950">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={article.coverImage}
              alt={article.coverAlt}
              className="aspect-[1200/630] w-full object-cover"
            />
          </div>
        </div>
      </header>

      {/* Article Body + Table of Contents */}
      <section className="py-12 md:py-16">
        <div className="mx-auto w-[calc(100%-var(--site--margin,1.5rem)*2)] max-w-[90rem]">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Sticky Table of Contents */}
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28 space-y-6 border border-black/10 bg-white p-6">
                <p className="text-xs font-medium uppercase tracking-widest text-dark-500">
                  Table of Contents
                </p>
                <ol className="space-y-2.5 text-sm text-dark-700">
                  {article.sections.map((sec, idx) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="block hover:text-brand-600 transition-colors leading-snug"
                      >
                        <span className="mr-2 text-xs text-dark-400">
                          0{idx + 1}
                        </span>
                        {sec.heading}
                      </a>
                    </li>
                  ))}
                </ol>

                <div className="border-t border-black/10 pt-5">
                  <p className="text-xs font-medium uppercase tracking-wider text-dark-500 mb-2">
                    Tags
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {article.tags.map((t) => (
                      <span
                        key={t}
                        className="bg-black/5 px-2.5 py-1 text-xs text-dark-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* Editorial Prose */}
            <article className="lg:col-span-8 max-w-[70ch] space-y-12">
              {article.sections.map((sec) => (
                <section key={sec.id} id={sec.id} className="scroll-mt-28 space-y-5">
                  <h2 className="text-2xl font-medium tracking-tight text-dark-950 sm:text-3xl leading-snug">
                    {sec.heading}
                  </h2>

                  {sec.paragraphs.map((p, i) => (
                    <p
                      key={i}
                      className="text-base leading-[1.75] text-dark-700 sm:text-[17px]"
                    >
                      {p}
                    </p>
                  ))}

                  {sec.subSections?.map((sub, si) => (
                    <div key={si} className="space-y-3 pt-2">
                      <h3 className="text-xl font-medium text-dark-950">
                        {sub.heading}
                      </h3>
                      {sub.paragraphs.map((sp, spi) => (
                        <p
                          key={spi}
                          className="text-base leading-[1.75] text-dark-700"
                        >
                          {sp}
                        </p>
                      ))}
                      {sub.bullets && (
                        <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-dark-700">
                          {sub.bullets.map((b, bi) => (
                            <li key={bi}>{b}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}

                  {sec.bullets && (
                    <ul className="list-disc space-y-2.5 pl-5 text-base leading-relaxed text-dark-700">
                      {sec.bullets.map((b, bi) => (
                        <li key={bi}>{b}</li>
                      ))}
                    </ul>
                  )}

                  {sec.table && (
                    <div className="overflow-x-auto border border-black/10 bg-white">
                      <table className="w-full border-collapse text-left text-sm">
                        <thead className="bg-dark-950 text-light-950">
                          <tr>
                            {sec.table.headers.map((h) => (
                              <th key={h} className="px-4 py-3 font-medium">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-black/10">
                          {sec.table.rows.map((row, ri) => (
                            <tr key={ri} className="hover:bg-black/[0.02]">
                              {row.map((cell, ci) => (
                                <td
                                  key={ci}
                                  className={`px-4 py-3 leading-relaxed ${
                                    ci === 0
                                      ? "font-medium text-dark-950"
                                      : "text-dark-700"
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {sec.callout && (
                    <div className="border-l-2 border-brand-600 bg-white p-5 border border-black/10">
                      <p className="text-xs font-medium uppercase tracking-widest text-brand-600 mb-1.5">
                        {sec.callout.title}
                      </p>
                      <p className="text-sm leading-relaxed text-dark-800">
                        {sec.callout.body}
                      </p>
                    </div>
                  )}
                </section>
              ))}

              {/* Conclusion */}
              <section className="space-y-4 border-t border-black/10 pt-8">
                <h2 className="text-2xl font-medium tracking-tight text-dark-950">
                  Conclusion
                </h2>
                <p className="text-base leading-[1.75] text-dark-700 sm:text-[17px]">
                  {article.conclusion}
                </p>
              </section>

              {/* Inline Article CTA */}
              <div className="bg-dark-950 p-7 text-light-950 sm:p-9">
                <p className="text-xs font-medium uppercase tracking-widest text-brand-400 mb-2">
                  Pixvarse Engineering &amp; Design
                </p>
                <h3 className="text-2xl font-normal text-white">
                  {article.ctaTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-light-600">
                  {article.ctaDescription}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex h-10 items-center gap-2 bg-light-950 px-5 text-sm font-medium text-dark-950 hover:bg-light-800 transition-colors"
                  >
                    <span>Start a project</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                  <a
                    href={PIXVARSE_BRAND.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center border border-white/20 px-5 text-sm font-medium text-light-950 hover:border-white/50 transition-colors"
                  >
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Author Card */}
              <div className="flex flex-col gap-5 border border-black/10 bg-white p-6 sm:flex-row sm:items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={PIXVARSE_BRAND.founder.image}
                  alt={PIXVARSE_BRAND.founder.imageAlt}
                  className="h-20 w-20 shrink-0 rounded-full object-cover object-top border border-black/10"
                />
                <div className="space-y-1">
                  <p className="text-xs font-medium uppercase tracking-wider text-dark-500">
                    About the Author
                  </p>
                  <p className="text-lg font-medium text-dark-950">
                    {PIXVARSE_BRAND.founder.name}
                  </p>
                  <p className="text-xs font-medium text-brand-600">
                    {PIXVARSE_BRAND.founder.fullTitle} · {PIXVARSE_BRAND.location}
                  </p>
                  <p className="pt-1 text-sm leading-relaxed text-dark-600">
                    {PIXVARSE_BRAND.founder.bio}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="border-t border-black/10 bg-white py-14 md:py-20">
          <div className="mx-auto w-[calc(100%-var(--site--margin,1.5rem)*2)] max-w-[90rem]">
            <div className="mb-8 flex items-end justify-between">
              <h2 className="text-2xl font-normal tracking-tight text-dark-950 sm:text-3xl">
                Related Reading
              </h2>
              <Link
                href="/blog"
                className="text-sm font-medium text-brand-600 hover:underline"
              >
                All articles →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="group space-y-3"
                >
                  <div className="overflow-hidden border border-black/10 bg-dark-950">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={rel.coverImage}
                      alt={rel.coverAlt}
                      loading="lazy"
                      className="aspect-[1200/630] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="text-xs font-medium uppercase tracking-wider text-brand-600">
                    {rel.readingTimeMinutes} min read
                  </p>
                  <h3 className="text-lg font-medium text-dark-950 group-hover:text-brand-600 transition-colors leading-snug">
                    {rel.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
