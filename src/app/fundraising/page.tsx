import type { Metadata } from "next";
import { STARTUP_SOLUTIONS_TRACKS } from "@/data/company";
import { PIXVARSE_BRAND } from "@/data/brand";
import { PixvarseButton } from "@/components/ui/PixvarseButton";

export const metadata: Metadata = {
  title: "Startup MVP & Website Launch Solutions | Pixvarse",
  description:
    "Launch-ready WordPress platforms, custom web applications, WooCommerce storefronts, and platform migrations built cleanly by Pixvarse.",
  alternates: { canonical: `${PIXVARSE_BRAND.siteUrl}/fundraising` },
};

export default function StartupSolutionsPage() {
  return (
    <div>
      <section className="bg-[#fafafa] pt-36 pb-24 text-[#171719]">
        <div className="grafit-shell">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
            LAUNCH &amp; GROWTH TRACKS
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-normal tracking-[-0.03em] sm:text-6xl">
            Websites &amp; Software Built for Your Next Stage
          </h1>
          <p className="mt-4 max-w-2xl text-base text-zinc-600">
            Structured execution tracks designed for startups, growing businesses, and agencies launching flagship WordPress websites, e-commerce stores, and custom SaaS applications.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STARTUP_SOLUTIONS_TRACKS.map((item) => (
              <div
                key={item.track}
                className="flex flex-col justify-between border border-black/10 bg-white p-7"
              >
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    {item.focus}
                  </div>
                  <div className="mt-4 text-2xl font-normal tracking-tight text-[#171719]">
                    {item.track}
                  </div>
                  <div className="mt-2 font-mono text-xs font-medium text-[#5b5bf6]">
                    {item.scope}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                    {item.deliverable}
                  </p>
                </div>
                <div className="mt-8 border-t border-black/10 pt-4 text-xs text-zinc-500">
                  {item.readiness}
                </div>
              </div>
            ))}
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
              Scope your launch
            </PixvarseButton>
          </div>
        </div>
      </section>
    </div>
  );
}
