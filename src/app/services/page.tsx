import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICE_PAGES } from "@/data/services";

export const metadata = {
  title: "Services | Grafit",
  description: "Design, development, and growth services for B2B tech leaders.",
};

export default function ServicesIndexPage() {
  const groups = ["Design", "Development", "Growth"] as const;

  return (
    <div className="bg-[#171719] pt-36 pb-24 text-[#fafafa]">
      <div className="grafit-shell">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#818cf8]">SERVICES</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-normal tracking-tight sm:text-6xl">
          One embedded team across design, engineering, and growth.
        </h1>

        <div className="mt-16 space-y-16">
          {groups.map((cat) => (
            <div key={cat}>
              <h2 className="border-b border-white/10 pb-3 font-mono text-xs uppercase tracking-widest text-zinc-400">
                {cat}
              </h2>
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
