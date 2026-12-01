"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CLIENT_SEGMENTS } from "@/data/work";
import { PARTNERSHIP_PILLARS_HOME } from "@/data/homepage";
import { PIXVARSE_BRAND } from "@/data/brand";
import { PixvarseButton } from "@/components/ui/PixvarseButton";

const SEGMENTS = ["All", "Direct Business Websites", "Digital & Creative Agency Partners", "SaaS, Startups & Custom Software"] as const;

export default function ClientsPage() {
  const [segment, setSegment] = useState<string>("All");

  const filtered =
    segment === "All"
      ? CLIENT_SEGMENTS
      : CLIENT_SEGMENTS.filter((c) => c.category === segment);

  return (
    <div className="bg-[#fafafa] pt-36 pb-24 text-[#171719]">
      <div className="grafit-shell">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
          CLIENT PARTNERSHIPS
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-normal tracking-[-0.03em] sm:text-6xl">
          Built for ambitious businesses and partner agencies globally
        </h1>
        <p className="mt-4 max-w-2xl text-base text-zinc-600">
          Led by Founder &amp; CEO {PIXVARSE_BRAND.founder.name} in {PIXVARSE_BRAND.location.display}. We intentionally do not publish unverified third-party client names without explicit client permission — instead, review how we collaborate across every engagement model below.
        </p>

        {/* Segment Filters */}
        <div className="mt-10 flex flex-wrap gap-2 border-y border-black/10 py-5">
          {SEGMENTS.map((seg) => (
            <button
              key={seg}
              type="button"
              onClick={() => setSegment(seg)}
              className={`cursor-pointer border px-4 py-2 text-xs font-medium transition-colors ${
                segment === seg
                  ? "border-[#171719] bg-[#171719] text-white"
                  : "border-black/15 bg-white text-zinc-700 hover:border-black/40"
              }`}
            >
              {seg === "All" ? "All Engagement Models" : seg}
            </button>
          ))}
        </div>

        {/* Partnership Segment Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {filtered.map((item) => (
            <div
              key={item.category}
              className="flex flex-col justify-between border border-black/10 bg-white p-7 transition-colors hover:border-black/30"
            >
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#5b5bf6]">
                  ENGAGEMENT MODEL
                </span>
                <h2 className="mt-3 text-2xl font-normal tracking-tight">{item.category}</h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600">{item.summary}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.brands.map((b) => (
                    <span key={b} className="bg-neutral-100 px-2.5 py-1 font-mono text-[10px] text-zinc-700">
                      {b}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-8 border-t border-black/10 pt-4">
                <Link
                  href={item.caseStudyHref}
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#171719] hover:text-[#5b5bf6]"
                >
                  <span>Explore core service</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Engineering Pillars */}
        <div className="mt-16 border border-black/10 bg-white p-8 sm:p-10">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            OUR COMMITMENT TO EVERY CLIENT
          </p>
          <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-3">
            {PARTNERSHIP_PILLARS_HOME.map((p) => (
              <div key={p.id} className="border-l border-black/10 pl-5">
                <div className="font-mono text-xs uppercase tracking-wider text-[#5b5bf6]">
                  {p.tabLabel}
                </div>
                <h3 className="mt-2 text-lg font-medium">{p.company}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{p.quote}</p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <PixvarseButton href="/contact" variant="dark">
              Start a partnership
            </PixvarseButton>
          </div>
        </div>
      </div>
    </div>
  );
}
