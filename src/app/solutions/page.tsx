import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SOLUTION_PAGES } from "@/data/services";

export const metadata = {
  title: "Solutions | Grafit",
  description: "End-to-end growth solutions for B2B tech teams.",
};

export default function SolutionsIndexPage() {
  return (
    <div className="bg-[#171719] pt-36 pb-24 text-[#fafafa]">
      <div className="grafit-shell">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#818cf8]">SOLUTIONS</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-normal tracking-tight sm:text-6xl">
          Tailored growth systems built around your stage.
        </h1>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SOLUTION_PAGES.map((sol) => (
            <Link
              key={sol.slug}
              href={`/solutions/${sol.slug}`}
              className="group flex flex-col justify-between border border-white/10 bg-[#1d1d21] p-7 transition-colors hover:border-[#818cf8]"
            >
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#818cf8]">
                  {sol.eyebrow}
                </span>
                <h2 className="mt-3 text-2xl font-normal text-white">{sol.headline}</h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{sol.subheadline}</p>
              </div>
              <div className="mt-8 flex items-center gap-2 text-sm font-medium text-white">
                <span>View solution</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
