"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { SHOWCASE_CATEGORIES, SAAS_SHOWCASE_ITEMS } from "@/data/resources";
import { PixvarseButton } from "@/components/ui/PixvarseButton";

const CATEGORY_MOCKUPS: Record<string, string> = {
  WordPress: "/assets/mockups/pixvarse-wordpress-corporate.svg",
  "Visual Builders": "/assets/mockups/pixvarse-elementor-divi.svg",
  "E-Commerce": "/assets/mockups/pixvarse-woocommerce-store.svg",
  Frontend: "/assets/mockups/pixvarse-saas-nextjs.svg",
  "Backend & APIs": "/assets/mockups/pixvarse-laravel-automation.svg",
  "SEO & Speed": "/assets/mockups/pixvarse-wordpress-corporate.svg",
  "Security & Care": "/assets/mockups/pixvarse-wordpress-corporate.svg",
  "AI & Automation": "/assets/mockups/pixvarse-laravel-automation.svg",
};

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
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#818cf8]">
            TECHNOLOGY &amp; ARCHITECTURE SHOWCASE
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-normal tracking-[-0.03em] sm:text-6xl">
            Pixvarse Stack &amp; Capability Directory
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-400">
            Browse the platforms, WordPress builders, custom software frameworks, SEO systems, and automation tools Pixvarse engineers in production.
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
                    placeholder="Filter capabilities..."
                    aria-label="Search architecture showcase"
                    className="w-full border border-white/15 bg-[#1d1d21] py-1.5 pl-8 pr-3 text-xs text-white outline-none focus:border-[#818cf8]"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {SHOWCASE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    setPage(1);
                  }}
                  className={`cursor-pointer border px-3.5 py-2 text-xs transition-colors ${
                    category === cat
                      ? "border-white bg-white font-medium text-[#171719]"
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
            {visible.map((item) => {
              const mockupSrc = CATEGORY_MOCKUPS[item.category] ?? "/assets/mockups/pixvarse-wordpress-corporate.svg";
              return (
                <Link
                  key={item.slug}
                  href={`/saas-showcase/${item.slug}`}
                  className="group flex flex-col border border-white/10 bg-[#1d1d21] transition-colors hover:border-[#818cf8]"
                >
                  {/* Preview Card */}
                  <div className="relative h-48 overflow-hidden border-b border-white/10 bg-[#111114]">
                    <img
                      src={mockupSrc}
                      alt={`${item.name} architecture preview`}
                      width={480}
                      height={300}
                      className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
                    />
                    <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent px-4 py-3 text-[10px]">
                      <span className="font-mono text-zinc-300">{item.website}</span>
                      <span className="border border-[#818cf8]/40 bg-[#5b5bf6]/20 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#c7d2fe]">
                        {item.category}
                      </span>
                    </div>
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111114] via-[#111114]/80 to-transparent px-4 pb-3 pt-6">
                      <p className="line-clamp-2 text-xs leading-snug text-zinc-200">{item.tagline}</p>
                    </div>
                  </div>

                  {/* Card Meta */}
                  <div className="flex items-center justify-between p-5">
                    <div>
                      <h2 className="text-base font-medium text-white group-hover:text-[#818cf8]">
                        {item.name}
                      </h2>
                      <span className="mt-1 block font-mono text-[10px] text-zinc-400">
                        Pixvarse Capability Track
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-zinc-400 group-hover:text-white" />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Pagination */}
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
            Let&apos;s build something together
          </h2>
          <div className="mt-8 flex justify-center">
            <PixvarseButton href="/contact" variant="dark">
              Start your project
            </PixvarseButton>
          </div>
        </div>
      </section>
    </div>
  );
}
