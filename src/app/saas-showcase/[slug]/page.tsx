import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { getSaasItemBySlug, SAAS_SHOWCASE_ITEMS } from "@/data/resources";
import { GrafitButton } from "@/components/ui/GrafitButton";

export default async function SaasShowcaseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getSaasItemBySlug(slug);
  const more = SAAS_SHOWCASE_ITEMS.filter((i) => i.slug !== item.slug).slice(0, 3);

  return (
    <div>
      <section className="bg-[#171719] pt-36 pb-20 text-[#fafafa]">
        <div className="grafit-shell">
          <Link
            href="/saas-showcase"
            className="inline-flex items-center gap-2 text-xs text-zinc-400 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to SaaS Showcase</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#818cf8]">
                {item.category}
              </span>
              <h1 className="mt-4 text-4xl font-normal tracking-tight text-white">
                {item.name}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-zinc-300">{item.tagline}</p>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  STACK & PATTERNS
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.stack.map((s) => (
                    <span
                      key={s}
                      className="border border-white/15 bg-[#1d1d21] px-3 py-1 font-mono text-xs text-zinc-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 space-y-2.5">
                {item.highlights.map((h) => (
                  <div key={h} className="flex items-center gap-2.5 text-sm text-zinc-300">
                    <Check className="h-4 w-4 text-[#818cf8]" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Website Frame Mockup */}
            <div className="lg:col-span-7">
              <div className="border border-white/15 bg-white p-6 text-[#171719] shadow-2xl sm:p-8">
                <div className="flex items-center justify-between border-b border-black/10 pb-3 text-xs text-zinc-500">
                  <span className="font-mono">{item.slug}.io</span>
                  <span className="font-mono text-[10px]">DESKTOP PREVIEW · 1440PX</span>
                </div>
                <div
                  className="mt-6 border border-black/10 p-8 text-white"
                  style={{
                    background: `radial-gradient(circle at 80% 20%, ${item.accent}66, #171719 75%)`,
                  }}
                >
                  <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-300">
                    {item.category}
                  </span>
                  <h2 className="mt-3 text-3xl font-normal tracking-tight">{item.name}</h2>
                  <p className="mt-3 max-w-md text-sm text-zinc-300">{item.tagline}</p>
                  <div className="mt-6 flex gap-3">
                    <span className="bg-white px-4 py-2 text-xs font-medium text-[#171719]">
                      Start trial
                    </span>
                    <span className="border border-white/25 px-4 py-2 text-xs">
                      Book demo
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* You might also like */}
          <div className="mt-20 border-t border-white/10 pt-14">
            <h2 className="text-2xl font-normal tracking-tight">You might also like</h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {more.map((m) => (
                <Link
                  key={m.slug}
                  href={`/saas-showcase/${m.slug}`}
                  className="group flex items-center justify-between border border-white/10 bg-[#1d1d21] p-6 hover:border-[#818cf8]"
                >
                  <div>
                    <div className="font-mono text-[10px] text-[#818cf8]">{m.category}</div>
                    <div className="mt-1 text-lg font-medium text-white">{m.name}</div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-zinc-400 group-hover:text-white" />
                </Link>
              ))}
            </div>
          </div>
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
