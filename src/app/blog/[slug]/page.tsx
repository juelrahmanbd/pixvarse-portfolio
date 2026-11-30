"use client";

import { use, useState } from "react";
import Link from "next/link";
import { Check, ChevronDown, Copy, FileText, Link2 } from "lucide-react";
import { BLOG_ARTICLES, getBlogArticleBySlug } from "@/data/resources";

export default function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const article = getBlogArticleBySlug(slug);
  const [copiedAction, setCopiedAction] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleCopy = (kind: "page" | "link" | "md") => {
    const payload =
      kind === "link"
        ? window.location.href
        : kind === "md"
        ? `# ${article.title}\n\n${article.excerpt}\n\n${article.sections
            .map((s) => `## ${s.heading}\n\n${s.paragraphs.join("\n\n")}`)
            .join("\n\n")}`
        : `${article.title}\n\n${article.tldr.join("\n")}`;
    navigator.clipboard?.writeText(payload).catch(() => {});
    setCopiedAction(kind);
    setTimeout(() => setCopiedAction(null), 1800);
  };

  const related = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <div className="bg-[#fafafa] pt-36 pb-24 text-[#171719]">
      <div className="grafit-shell">
        {/* Header */}
        <div className="mx-auto max-w-4xl border-b border-black/10 pb-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 font-mono text-xs text-zinc-500">
              <span className="border border-black/15 bg-white px-2.5 py-0.5 text-[#171719]">
                {article.tag}
              </span>
              <span>{article.date}</span>
              <span>•</span>
              <span>{article.readTime}</span>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleCopy("page")}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-black/15 bg-white px-3 py-1.5 text-xs hover:border-black/40"
              >
                {copiedAction === "page" ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                <span>Copy Page</span>
              </button>
              <button
                type="button"
                onClick={() => handleCopy("link")}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-black/15 bg-white px-3 py-1.5 text-xs hover:border-black/40"
              >
                {copiedAction === "link" ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Link2 className="h-3.5 w-3.5" />}
                <span>Copy link</span>
              </button>
              <button
                type="button"
                onClick={() => handleCopy("md")}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-black/15 bg-white px-3 py-1.5 text-xs hover:border-black/40"
              >
                {copiedAction === "md" ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <FileText className="h-3.5 w-3.5" />}
                <span>Copy as .md</span>
              </button>
            </div>
          </div>

          <h1 className="mt-6 text-3xl font-normal leading-tight tracking-[-0.03em] sm:text-5xl">
            {article.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-zinc-600">{article.excerpt}</p>
        </div>

        {/* Sticky TOC + Body */}
        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 border border-black/10 bg-white p-5">
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                ON THIS PAGE
              </p>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <a href="#tldr" className="font-medium text-[#5b5bf6]">
                    TL;DR
                  </a>
                </li>
                {article.sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="text-zinc-600 hover:text-[#171719]">
                      {s.heading}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#faqs" className="text-zinc-600 hover:text-[#171719]">
                    FAQs
                  </a>
                </li>
              </ul>
            </div>
          </aside>

          <article className="space-y-10 lg:col-span-8">
            <div id="tldr" className="border border-black/10 bg-white p-6">
              <h2 className="font-mono text-xs uppercase tracking-widest text-[#5b5bf6]">
                TL;DR
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-zinc-700">
                {article.tldr.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <span className="text-[#5b5bf6]">•</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {article.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="scroll-mt-28 space-y-4">
                <h2 className="text-2xl font-normal tracking-tight">{sec.heading}</h2>
                {sec.paragraphs.map((p, i) => (
                  <p key={i} className="text-base leading-relaxed text-zinc-700">
                    {p}
                  </p>
                ))}
                {sec.bullets && (
                  <ul className="space-y-2 border-l-2 border-[#5b5bf6] pl-4 text-sm text-zinc-700">
                    {sec.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* FAQs */}
            <section id="faqs" className="scroll-mt-28 border-t border-black/10 pt-8">
              <h2 className="text-2xl font-normal tracking-tight">FAQs</h2>
              <div className="mt-4 divide-y divide-black/10 border-y border-black/10">
                {article.faqs.map((faq, idx) => (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between py-4 text-left text-sm font-medium"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          openFaq === idx ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openFaq === idx && (
                      <p className="pb-4 text-sm text-zinc-600">{faq.answer}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </article>
        </div>

        {/* Related Insights */}
        <div className="mx-auto mt-20 max-w-4xl border-t border-black/10 pt-12">
          <h2 className="text-2xl font-normal tracking-tight">Insights to help you succeed</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="border border-black/10 bg-white p-5 hover:border-black/30"
              >
                <span className="font-mono text-[10px] text-[#5b5bf6]">{item.tag}</span>
                <h3 className="mt-2 text-base font-medium leading-snug">{item.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
