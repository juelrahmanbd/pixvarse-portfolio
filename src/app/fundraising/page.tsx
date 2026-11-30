"use client";

import { useState } from "react";
import { FUNDRAISING_MILESTONES } from "@/data/company";
import { GrafitButton } from "@/components/ui/GrafitButton";

export default function FundraisingPage() {
  const [yearFilter, setYearFilter] = useState<"All" | "2026" | "2025">("All");

  const filtered =
    yearFilter === "All"
      ? FUNDRAISING_MILESTONES
      : FUNDRAISING_MILESTONES.filter((m) => m.year.includes(yearFilter));

  return (
    <div>
      <section className="bg-[#fafafa] pt-36 pb-24 text-[#171719]">
        <div className="grafit-shell">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
            CLIENT MILESTONES
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-normal tracking-[-0.03em] sm:text-6xl">
            Fundraising Milestones of Our Clients
          </h1>
          <p className="mt-4 max-w-xl text-base text-zinc-600">
            Over $500M+ raised and strategic exits achieved by B2B tech teams partnering with Grafit across brand, web, and growth.
          </p>

          <div className="mt-10 flex gap-2 border-y border-black/10 py-4">
            {(["All", "2026", "2025"] as const).map((y) => (
              <button
                key={y}
                type="button"
                onClick={() => setYearFilter(y)}
                className={`cursor-pointer border px-4 py-2 font-mono text-xs transition-colors ${
                  yearFilter === y
                    ? "border-[#171719] bg-[#171719] text-white"
                    : "border-black/15 bg-white text-zinc-700 hover:border-black/40"
                }`}
              >
                {y === "All" ? "All Milestones" : y}
              </button>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((item) => (
              <div
                key={item.company}
                className="flex flex-col justify-between border border-black/10 bg-white p-7"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
                    <span>{item.category}</span>
                    <span>{item.year}</span>
                  </div>
                  <div className="mt-6 text-4xl font-normal tracking-tight text-[#171719]">
                    {item.amount}
                  </div>
                  <div className="mt-1 text-xs font-medium text-[#5b5bf6]">{item.round}</div>
                </div>
                <div className="mt-8 border-t border-black/10 pt-4 text-lg font-semibold">
                  {item.company}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#171719] py-20 text-center text-white">
        <div className="grafit-shell">
          <h2 className="text-3xl font-normal tracking-tight sm:text-5xl">
            Preparing for your next round?
          </h2>
          <div className="mt-8 flex justify-center">
            <GrafitButton href="/contact" variant="light">
              Let’s talk growth
            </GrafitButton>
          </div>
        </div>
      </section>
    </div>
  );
}
