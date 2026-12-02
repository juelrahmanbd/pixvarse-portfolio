"use client";

import { use, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, FileText, Link2 } from "lucide-react";
import { BLOG_ARTICLES, getBlogArticleBySlug } from "@/data/resources";
import { PixvarseButton } from "@/components/ui/PixvarseButton";

export default function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const article = getBlogArticleBySlug(slug);
  const [copiedAction, setCopiedAction] = useState<string | null>(null);

  const handleCopy = (kind: "page" | "link" | "md") => {
    const payload =
      kind === "link"
        ? window.location.href
        : kind === "md"
        ? `# ${article.title}\n\n${article.excerpt}\n\n${article.sections
            .map((s) => `## ${s.heading}\n\n${s.body}`)
            .join("\n\n")}`
        : `${article.title}\n\n${article.excerpt}`;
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
              <span>{article.publishedAt}</span>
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
                <span>Copy Summary</span>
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
          <p className="mt-3 font-mono text-xs text-zinc-500">By {article.author} · Pixvarse</p>
        </div>

        {/* Sticky TOC + Body */}
        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="border border-black/10 bg-white p-5 lg:sticky lg:top-28">
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                ON THIS PAGE
              </p>
              <ul className="mt-3 space-y-2 text-xs">
                {article.sections.map((s, idx) => (
                  <li key={s.heading}>
                    <a href={`#sec-${idx}`} className="text-zinc-600 hover:text-[#171719]">
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-black/10 pt-5">
                <PixvarseButton href="/contact" variant="dark" className="w-full">
                  Work with Pixvarse
                </PixvarseButton>
              </div>
            </div>
          </aside>

          <div className="space-y-10 lg:col-span-8">
            <div className="border border-black/10 bg-white p-2">
              <img
                src={article.coverImage}
                alt={article.title}
                width={720}
                height={380}
                className="w-full object-cover"
              />
            </div>

            {article.sections.map((sec, idx) => (
              <section key={sec.heading} id={`sec-${idx}`} className="scroll-mt-28 space-y-3">
                <h2 className="text-2xl font-normal tracking-tight">{sec.heading}</h2>
                <p className="text-base leading-relaxed text-zinc-700">{sec.body}</p>
              </section>
            ))}
          </div>
        </div>

        {/* Related Articles */}
        <div className="mx-auto mt-20 max-w-4xl border-t border-black/10 pt-12">
          <h2 className="text-2xl font-normal tracking-tight">More Pixvarse guides</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/blog/${r.slug}`}
                className="group flex flex-col justify-between border border-black/10 bg-white p-5 transition-colors hover:border-black/30"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase text-[#5b5bf6]">{r.tag}</span>
                  <h3 className="mt-2 text-base font-medium leading-snug group-hover:text-[#5b5bf6]">
                    {r.title}
                  </h3>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium">
                  <span>Read</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
