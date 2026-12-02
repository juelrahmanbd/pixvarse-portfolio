"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROJECTS_LIST } from "@/data/work";
import { PixvarseButton } from "@/components/ui/PixvarseButton";
import { EditorialTextReveal } from "@/components/motion/EditorialTextReveal";
import { CinematicImageReveal } from "@/components/motion/CinematicImageReveal";

const CATEGORY_FILTERS = ["All", "WordPress", "Web Applications", "E-commerce", "Business Websites", "Custom Software"] as const;

export default function ProjectsPage() {
  const [filter, setFilter] = useState<string>("All");

  const filtered =
    filter === "All"
      ? PROJECTS_LIST
      : PROJECTS_LIST.filter((p) => p.category === filter);

  return (
    <div className="bg-[#171719] pt-36 pb-24 text-[#fafafa]">
      <div className="grafit-shell">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#818cf8]">
          CAPABILITY PORTFOLIO // DEMO SHOWCASES
        </p>
        <EditorialTextReveal as="h1" immediate className="mt-4 max-w-3xl text-4xl font-normal tracking-[-0.03em] sm:text-6xl">
          Architecture built across WordPress &amp; modern web stacks
        </EditorialTextReveal>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400">
          Reference specimens demonstrating Pixvarse production engineering across custom WordPress, Elementor Pro, Divi 5, WooCommerce, Next.js, and Laravel.
        </p>

        {/* Category Filters */}
        <div className="mt-10 flex flex-wrap gap-2 border-b border-white/10 pb-8">
          {CATEGORY_FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`cursor-pointer border px-4 py-2 text-xs font-medium transition-colors ${
                filter === f
                  ? "border-white bg-white text-[#171719]"
                  : "border-white/15 bg-transparent text-zinc-400 hover:border-white/40 hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group flex flex-col justify-between border border-white/10 bg-[#1d1d21] p-6 transition-all hover:border-[#818cf8]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-lg font-semibold text-white">{project.name}</span>
                  <span className="shrink-0 font-mono text-[10px] text-[#818cf8]">{project.category}</span>
                </div>
                <CinematicImageReveal parallax direction="up" className="relative my-5 aspect-[16/10] w-full border border-white/10 bg-[#111114]">
                  <img
                    src={project.mockupImage}
                    alt={`${project.name} showcase preview`}
                    width={480}
                    height={300}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3.5 py-2.5">
                    <span className="border border-white/15 bg-black/55 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-zinc-200">
                      DEMO SHOWCASE
                    </span>
                    <span className="font-mono text-[10px] text-[#a5b4fc]">{project.resultMetric}</span>
                  </div>
                </CinematicImageReveal>
                <p className="text-sm leading-relaxed text-zinc-300 group-hover:text-white">
                  {project.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.services.map((d) => (
                    <span
                      key={d}
                      className="border border-white/10 px-2 py-0.5 font-mono text-[10px] text-zinc-400"
                    >
                      {d}
                    </span>
                  ))}
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-1 group-hover:text-white" />
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-20 border-t border-white/10 pt-14 text-center">
          <h2 className="text-3xl font-normal tracking-tight">Planning your own platform?</h2>
          <div className="mt-6 flex justify-center">
            <PixvarseButton href="/contact" variant="light">
              Start a project
            </PixvarseButton>
          </div>
        </div>
      </div>
    </div>
  );
}
