"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { SAAS_CATEGORIES, SAAS_SHOWCASE_ITEMS } from "@/data/resources";
import { GrafitButton } from "@/components/ui/GrafitButton";

const PAGE_SIZE = 9;

export default function SaasShowcasePage() {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const filtered = SAAS_SHOWCASE_ITEMS.filter((item) => {
    const catMatch = category === "All" || item.category === category;
    const qMatch =
      !query.trim() ||
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.tagline.toLowerCase().includes(query.toLowerCase());
    return catMatch && qMatch;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <div>
      <section className="bg-[#171719] pt-36 pb-24 text-[#fafafa]">
        <div className="grafit-shell">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
            SAAS SHOWCASE
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-normal tracking-[-0.03em] sm:text-6xl">
            200 Best Webflow SaaS Websites
          </h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-zinc-400">
            We have selected a collection of top Webflow websites and compiled essential design, stack, and positioning patterns for B2B marketers.
          </p>

          {/* Categories + Search */}
          <div className="mt-12 space-y-4 border-y border-white/10 py-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono text-xs text-zinc-400">Categories</span>
              <div className="flex items-center gap-3">
                {(category !== "All" || query) && (
                  <button
                    type="button"
                    onClick={() => {
                      setCategory("All");
                      setQuery("");
                      setPage(1);
                    }}
                    className="cursor-pointer font-mono text-xs text-[#818cf8] underline"
                  >
                    Clear
                  </button>
                )}
                <div className="relative w-56">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setPage(1);
                    }}
                    placeholder="Filter showcase..."
                    aria-label="Search SaaS showcase"
                    className="w-full border border-white/15 bg-[#1d1d21] py-1.5 pl-8 pr-3 text-xs text-white outline-none focus:border-[#818cf8]"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {["All", ...SAAS_CATEGORIES].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    setPage(1);
                  }}
                  className={`cursor-pointer border px-3.5 py-2 text-xs transition-colors ${
                    category === cat
                      ? "border-white bg-white text-[#171719] font-medium"
                      : "border-white/15 bg-transparent text-zinc-300 hover:border-white/40"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Showcase Grid */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((item) => (
              <Link
                key={item.slug}
                href={`/saas-showcase/${item.slug}`}
                className="group flex flex-col border border-white/10 bg-[#1d1d21] transition-colors hover:border-[#818cf8]"
              >
                {/* Mockup Preview Card */}
                <div className="relative h-52 overflow-hidden border-b border-white/10 bg-white p-5 text-[#171719]">
                  <div className="flex items-center justify-between border-b border-black/10 pb-2 text-[10px] text-zinc-500">
                    <span className="font-mono">{item.slug}.io</span>
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: item.accent }}
                    />
                  </div>
                  <div className="mt-4">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      {item.category}
                    </div>
                    <div className="mt-1.5 text-lg font-medium leading-snug text-[#171719]">
                      {item.tagline}
                    </div>
                    <div className="mt-4 flex gap-1.5">
                      <span className="bg-[#171719] px-2.5 py-1 text-[10px] text-white">
                        Get started
                      </span>
                      <span className="border border-black/15 px-2.5 py-1 text-[10px]">
                        Book demo
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Meta */}
                <div className="flex items-center justify-between p-5">
                  <div>
                    <h2 className="text-base font-medium text-white group-hover:text-[#818cf8]">
                      {item.name}
                    </h2>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {item.stack.map((s) => (
                        <span key={s} className="font-mono text-[10px] text-zinc-400">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-zinc-400 group-hover:text-white" />
                </div>
              </Link>
            ))}
          </div>

          {/* Local Pagination */}
          {totalPages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-2">
              {Array.from({ length: totalPages }).map((_, idx) => {
                const n = idx + 1;
                return (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setPage(n)}
                    className={`h-9 w-9 cursor-pointer border font-mono text-xs ${
                      safePage === n
                        ? "border-white bg-white text-[#171719]"
                        : "border-white/15 text-zinc-400 hover:border-white/40"
                    }`}
                  >
                    {n}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="bg-[#fafafa] py-20 text-center text-[#171719]">
        <div className="grafit-shell">
          <h2 className="text-3xl font-normal tracking-tight sm:text-5xl">
            Fast-track your launch and growth
          </h2>
          <div className="mt-8 flex justify-center">
            <GrafitButton href="/contact" variant="dark">
              Let’s talk growth
            </GrafitButton>
          </div>
        </div>
      </section>
    </div>
  );
}
