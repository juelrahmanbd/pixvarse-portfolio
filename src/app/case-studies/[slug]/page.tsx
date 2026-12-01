import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Layers } from "lucide-react";
import { CASE_STUDIES } from "@/data/work";
import { PIXVARSE_BRAND } from "@/data/brand";
import { PixvarseButton } from "@/components/ui/PixvarseButton";

export function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = CASE_STUDIES.find((c) => c.slug === slug);
  if (!cs) return { title: "Architecture Showcase | Pixvarse" };
  return {
    title: `${cs.brand} — Architecture Showcase | Pixvarse`,
    description: cs.summary,
    alternates: { canonical: `${PIXVARSE_BRAND.siteUrl}/case-studies/${cs.slug}` },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = CASE_STUDIES.find((c) => c.slug === slug);
  if (!cs) notFound();

  const more = CASE_STUDIES.filter((c) => c.slug !== cs.slug).slice(0, 3);
  const allMetrics = [cs.heroMetric, ...cs.secondaryMetrics];

  return (
    <div>
      {/* Dark Hero + Architectural Bento */}
      <section className="bg-[#171719] pt-36 pb-20 text-[#fafafa]">
        <div className="grafit-shell">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
            {cs.eyebrow}
          </p>
          <h1 className="mt-4 max-w-4xl text-3xl font-normal leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl">
            {cs.headline}
          </h1>

          {/* Bento Highlights + Note Card */}
          <div className="mt-12 grid grid-cols-1 border border-white/15 bg-gradient-to-br from-[#2d2057] via-[#1f2957] to-[#171719] lg:grid-cols-12">
            <div className="divide-y divide-white/15 border-b border-white/15 lg:col-span-4 lg:border-b-0 lg:border-r">
              {allMetrics.map((m) => (
                <div key={m.label} className="p-7">
                  <div className="text-3xl font-normal tracking-tight text-white">{m.value}</div>
                  <div className="mt-2 text-xs leading-relaxed text-zinc-300">{m.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-8">
              <div>
                <Layers strokeWidth={1.5} className="h-7 w-7 text-white/40" />
                <blockquote className="mt-5 text-xl leading-relaxed text-white sm:text-2xl">
                  {cs.quote.text}
                </blockquote>
              </div>
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
                <div>
                  <div className="text-sm font-medium text-white">{cs.quote.author}</div>
                  <div className="text-xs text-zinc-300">{cs.quote.role}</div>
                </div>
                <span className="font-mono text-xs tracking-wider text-zinc-300">{cs.timeline}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Light Narrative Body with Sticky TOC + Mockup Visual */}
      <section className="bg-[#fafafa] py-20 text-[#171719]">
        <div className="grafit-shell">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <aside className="lg:col-span-4">
              <div className="border border-black/10 bg-white p-6 lg:sticky lg:top-28">
                <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                  ARCHITECTURE BREAKDOWN
                </p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li>
                    <a href="#intro" className="font-medium text-[#171719] hover:text-[#5b5bf6]">
                      01. Overview
                    </a>
                  </li>
                  <li>
                    <a href="#challenge" className="text-zinc-600 hover:text-[#5b5bf6]">
                      02. Technical Problem
                    </a>
                  </li>
                  <li>
                    <a href="#solution" className="text-zinc-600 hover:text-[#5b5bf6]">
                      03. Pixvarse Solution
                    </a>
                  </li>
                  <li>
                    <a href="#summary" className="text-zinc-600 hover:text-[#5b5bf6]">
                      04. Verified Standards
                    </a>
                  </li>
                </ul>
                <div className="mt-6 border-t border-black/10 pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                    TECHNOLOGIES &amp; SCOPE
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {cs.services.map((t) => (
                      <span
                        key={t}
                        className="border border-black/10 bg-neutral-50 px-2 py-0.5 font-mono text-[10px]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            <div className="space-y-12 lg:col-span-8">
              <div className="border border-black/10 bg-white p-3">
                <img
                  src={cs.mockupImage}
                  alt={`${cs.brand} architecture preview`}
                  width={720}
                  height={420}
                  className="w-full object-cover"
                />
              </div>

              <div id="intro" className="scroll-mt-28">
                <h2 className="text-2xl font-normal tracking-tight sm:text-3xl">Overview</h2>
                <p className="mt-4 text-base leading-relaxed text-zinc-700">{cs.summary}</p>
              </div>

              <div id="challenge" className="scroll-mt-28 border-t border-black/10 pt-10">
                <h2 className="text-2xl font-normal tracking-tight sm:text-3xl">
                  Common Technical Bottleneck
                </h2>
                <p className="mt-4 text-base leading-relaxed text-zinc-700">{cs.challenge}</p>
              </div>

              <div id="solution" className="scroll-mt-28 border-t border-black/10 pt-10">
                <h2 className="text-2xl font-normal tracking-tight sm:text-3xl">
                  Pixvarse Engineering Approach
                </h2>
                <p className="mt-4 text-base leading-relaxed text-zinc-700">{cs.solution}</p>
                <div className="mt-6 space-y-3 border border-black/10 bg-white p-6">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    DELIVERABLE OUTCOMES
                  </p>
                  {cs.outcomes.map((item) => (
                    <div key={item} className="flex items-start gap-3 text-sm text-zinc-800">
                      <Check strokeWidth={1.75} className="mt-0.5 h-4 w-4 shrink-0 text-[#5b5bf6]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div id="summary" className="scroll-mt-28 border-t border-black/10 pt-10">
                <h2 className="text-2xl font-normal tracking-tight sm:text-3xl">Template Extensibility</h2>
                <p className="mt-4 text-base leading-relaxed text-zinc-700">
                  Add approved client launches or custom repositories cleanly in <code className="bg-black/5 px-1.5 py-0.5 font-mono text-xs">src/data/work.ts</code> with zero code duplication.
                </p>
              </div>
            </div>
          </div>

          {/* Explore More Showcases */}
          <div className="mt-24 border-t border-black/10 pt-14">
            <h2 className="text-2xl font-normal tracking-tight sm:text-3xl">
              Explore more showcases
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {more.map((item) => (
                <Link
                  key={item.slug}
                  href={`/case-studies/${item.slug}`}
                  className="group flex flex-col justify-between border border-black/10 bg-white p-6 transition-colors hover:border-black/30"
                >
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      {item.brand}
                    </span>
                    <h3 className="mt-3 text-lg font-medium leading-snug text-[#171719] group-hover:text-[#5b5bf6]">
                      {item.headline}
                    </h3>
                  </div>
                  <div className="mt-6 flex items-center gap-2 text-xs font-medium">
                    <span>View specimen</span>
                    <ArrowRight strokeWidth={1.65} className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#171719] py-20 text-center text-white">
        <div className="grafit-shell">
          <h2 className="text-3xl font-normal tracking-tight sm:text-5xl">
            Let&apos;s build something together.
          </h2>
          <div className="mt-8 flex justify-center">
            <PixvarseButton href="/contact" variant="light">
              Start your project
            </PixvarseButton>
          </div>
        </div>
      </section>
    </div>
  );
}
