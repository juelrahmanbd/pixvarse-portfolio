"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROJECTS_LIST } from "@/data/work";
import { GrafitButton } from "@/components/ui/GrafitButton";

const DELIVERABLE_FILTERS = ["All", "Web Design", "Webflow", "Branding", "CRO", "Ads", "Migration"] as const;

export default function ProjectsPage() {
  const [filter, setFilter] = useState<string>("All");

  const filtered =
    filter === "All"
      ? PROJECTS_LIST
      : PROJECTS_LIST.filter((p) =>
          p.deliverables.some((d) => d.toLowerCase().includes(filter.toLowerCase()))
        );

  return (
    <div className="bg-[#171719] pt-36 pb-24 text-[#fafafa]">
      <div className="grafit-shell">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#818cf8]">PROJECTS</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-normal tracking-[-0.03em] sm:text-6xl">
          Where strategy meets results
        </h1>

        {/* Deliverable Filters */}
        <div className="mt-10 flex flex-wrap gap-2 border-b border-white/10 pb-8">
          {DELIVERABLE_FILTERS.map((f) => (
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
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold text-white">{project.name}</span>
                  <span className="font-mono text-[11px] text-[#818cf8]">{project.impact}</span>
                </div>
                <div
                  className="my-5 flex h-36 items-end border border-white/10 p-4"
                  style={{
                    background: `radial-gradient(circle at 80% 20%, ${project.accent}33, #141417 80%)`,
                  }}
                >
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    {project.industry} · {project.year}
                  </span>
                </div>
                <h2 className="text-lg font-normal leading-snug text-zinc-100 group-hover:text-white">
                  {project.headline}
                </h2>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.deliverables.map((d) => (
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
          <h2 className="text-3xl font-normal tracking-tight">Want results like these?</h2>
          <div className="mt-6 flex justify-center">
            <GrafitButton href="/contact" variant="light">
              Start a project
            </GrafitButton>
          </div>
        </div>
      </div>
    </div>
  );
}
