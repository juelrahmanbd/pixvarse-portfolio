import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { getSaasItemBySlug, SAAS_SHOWCASE_ITEMS } from "@/data/resources";
import { PixvarseButton } from "@/components/ui/PixvarseButton";

export default async function SaasShowcaseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getSaasItemBySlug(slug);
  const more = SAAS_SHOWCASE_ITEMS.filter((i) => i.slug !== item.slug).slice(0, 3);

  const standards = [
    "Clean semantic markup & Core Web Vitals optimization",
    "Direct founder & senior engineering execution",
    "Maintainable, well-documented code ownership",
  ];

  return (
    <div>
      <section className="bg-[#171719] pt-36 pb-20 text-[#fafafa]">
        <div className="grafit-shell">
          <Link
            href="/saas-showcase"
            className="inline-flex items-center gap-2 text-xs text-zinc-400 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Capability Directory</span>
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

              <div className="mt-8 space-y-2.5">
                {standards.map((h) => (
                  <div key={h} className="flex items-center gap-2.5 text-sm text-zinc-300">
                    <Check className="h-4 w-4 shrink-0 text-[#818cf8]" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <PixvarseButton href="/contact" variant="light">
                  Request this capability
                </PixvarseButton>
              </div>
            </div>

            {/* Architecture Preview Card */}
            <div className="lg:col-span-7">
              <div className="border border-white/15 bg-white p-6 text-[#171719] shadow-2xl sm:p-8">
                <div className="flex items-center justify-between border-b border-black/10 pb-3 text-xs text-zinc-500">
                  <span className="font-mono">{item.website}</span>
                  <span className="font-mono text-[10px]">PIXVARSE ARCHITECTURE</span>
                </div>
                <div className="mt-6 border border-black/10 bg-[radial-gradient(circle_at_80%_20%,rgba(91,91,246,0.38),#171719_75%)] p-8 text-white">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-300">
                    {item.category}
                  </span>
                  <h2 className="mt-3 text-3xl font-normal tracking-tight">{item.name}</h2>
                  <p className="mt-3 max-w-md text-sm text-zinc-300">{item.tagline}</p>
                  <div className="mt-6 flex gap-3">
                    <Link href="/contact" className="bg-white px-4 py-2 text-xs font-medium text-[#171719]">
                      Start a project
                    </Link>
                    <Link href="/services" className="border border-white/25 px-4 py-2 text-xs">
                      All services
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Related */}
          <div className="mt-20 border-t border-white/10 pt-14">
            <h2 className="text-2xl font-normal tracking-tight">Related capabilities</h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {more.map((m) => (
                <Link
                  key={m.slug}
                  href={`/saas-showcase/${m.slug}`}
                  className="border border-white/10 bg-[#1d1d21] p-6 transition-colors hover:border-[#818cf8]"
                >
                  <span className="font-mono text-[10px] uppercase text-[#818cf8]">{m.category}</span>
                  <h3 className="mt-2 text-lg font-medium">{m.name}</h3>
                  <p className="mt-2 text-xs text-zinc-400">{m.tagline}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
