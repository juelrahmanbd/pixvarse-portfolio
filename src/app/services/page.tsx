import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICE_PAGES } from "@/data/services";
import { PIXVARSE_BRAND } from "@/data/brand";

export const metadata: Metadata = {
  title: "Services — WordPress, Custom Web, Software & SEO | Pixvarse",
  description:
    "Explore Pixvarse digital engineering capabilities: flagship custom WordPress, Elementor, Divi 5 & WooCommerce development, Next.js/Laravel apps, UI/UX design, and Technical SEO.",
  alternates: { canonical: `${PIXVARSE_BRAND.siteUrl}/services` },
};

export default function ServicesIndexPage() {
  const groups = ["WordPress", "Design", "Development", "Growth"] as const;

  return (
    <div className="bg-[#171719] pt-36 pb-24 text-[#fafafa]">
      <div className="grafit-shell">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#818cf8]">
          PIXVARSE SERVICE INVENTORY
        </p>
        <h1 className="mt-4 max-w-4xl text-4xl font-normal tracking-tight sm:text-6xl">
          Flagship WordPress, custom web engineering, design, and growth under one partner.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400">
          Led by Founder &amp; CEO Juel Rahman in {PIXVARSE_BRAND.location.display}. Every service is preserved, structured around maintainable code, and engineered cleanly for long-term ownership.
        </p>

        <div className="mt-16 space-y-16">
          {groups.map((cat) => (
            <div key={cat}>
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-300">
                  {cat === "WordPress" ? "FLAGSHIP: WORDPRESS & E-COMMERCE ECOSYSTEM" : cat}
                </h2>
                {cat === "WordPress" && (
                  <span className="border border-[#818cf8]/40 bg-[#5b5bf6]/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#a5b4fc]">
                    CORE STRENGTH
                  </span>
                )}
              </div>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {SERVICE_PAGES.filter((s) => s.category === cat).map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="group flex flex-col justify-between border border-white/10 bg-[#1d1d21] p-6 transition-colors hover:border-[#818cf8]"
                  >
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        {service.eyebrow}
                      </span>
                      <h3 className="mt-3 text-xl font-medium text-white group-hover:text-[#818cf8]">
                        {service.headline}
                      </h3>
                      <p className="mt-2 text-sm text-zinc-400">{service.subheadline}</p>
                    </div>
                    <div className="mt-6 flex items-center gap-2 text-xs font-medium text-zinc-200">
                      <span>Explore service</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
