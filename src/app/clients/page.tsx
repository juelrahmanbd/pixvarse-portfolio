"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { CLIENTS_DIRECTORY, type ClientSegment } from "@/data/work";

const SEGMENTS: ("All" | ClientSegment)[] = [
  "All",
  "Startups",
  "Scaleup",
  "Enterprise",
  "Consulting",
];

export default function ClientsPage() {
  const [segment, setSegment] = useState<"All" | ClientSegment>("All");
  const [query, setQuery] = useState("");

  const filtered = CLIENTS_DIRECTORY.filter((c) => {
    const matchesSegment = segment === "All" || c.segment === segment;
    const matchesQuery =
      !query.trim() ||
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.industry.toLowerCase().includes(query.toLowerCase()) ||
      c.description.toLowerCase().includes(query.toLowerCase());
    return matchesSegment && matchesQuery;
  });

  const countFor = (seg: "All" | ClientSegment) =>
    seg === "All"
      ? CLIENTS_DIRECTORY.length
      : CLIENTS_DIRECTORY.filter((c) => c.segment === seg).length;

  return (
    <div className="bg-[#fafafa] pt-36 pb-24 text-[#171719]">
      <div className="grafit-shell">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">CLIENTS</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-normal tracking-[-0.03em] sm:text-6xl">
          Clients we’ve turned into long-term partners
        </h1>

        {/* Filter & Search Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-black/10 py-5">
          <div className="flex flex-wrap gap-2">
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
                {seg === "All" ? "All Clients" : seg}{" "}
                <span className="ml-1 font-mono opacity-65">[{countFor(seg)}]</span>
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search clients or industry..."
              aria-label="Search clients"
              className="w-full border border-black/15 bg-white py-2 pl-9 pr-3 text-xs text-[#171719] outline-none focus:border-[#5b5bf6]"
            />
          </div>
        </div>

        {/* Clients Grid */}
        <div className="mt-10 grid grid-cols-1 border-l border-t border-black/10 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((client) => (
            <div
              key={client.name}
              className="flex flex-col justify-between border-b border-r border-black/10 bg-white p-7 transition-colors hover:bg-neutral-50"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xl font-semibold tracking-tight">{client.name}</h2>
                  <span className="border border-black/10 px-2 py-0.5 font-mono text-[10px] uppercase text-zinc-500">
                    {client.segment}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11px] text-[#5b5bf6]">{client.industry}</p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600">{client.description}</p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-black/10 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {client.scope.map((s) => (
                    <span
                      key={s}
                      className="bg-neutral-100 px-2 py-0.5 font-mono text-[10px] text-zinc-600"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                {client.href && (
                  <Link
                    href={client.href}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#171719] hover:text-[#5b5bf6]"
                  >
                    <span>View</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
