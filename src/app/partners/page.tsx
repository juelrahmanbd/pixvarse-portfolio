import { PARTNERS_LIST } from "@/data/company";
import { GrafitButton } from "@/components/ui/GrafitButton";

export const metadata = {
  title: "Our Trusted Network of Partners | Grafit",
  description: "Specialized positioning, pricing, SEO, RevOps, and paid acquisition partners.",
};

export default function PartnersPage() {
  return (
    <div>
      <section className="bg-[#fafafa] pt-36 pb-24 text-[#171719]">
        <div className="grafit-shell">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
            ECOSYSTEM
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-normal tracking-[-0.03em] sm:text-6xl">
            Our Trusted Network of Partners
          </h1>
          <p className="mt-4 max-w-xl text-base text-zinc-600">
            We collaborate with best-in-class B2B positioning, pricing, RevOps, and paid media specialists so every layer of your growth engine works in harmony.
          </p>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PARTNERS_LIST.map((partner) => (
              <div
                key={partner.name}
                className="flex flex-col justify-between border border-black/10 bg-white p-7"
              >
                <div>
                  <span className="inline-block border border-black/10 bg-neutral-50 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#5b5bf6]">
                    {partner.badge}
                  </span>
                  <h2 className="mt-4 text-2xl font-medium tracking-tight">{partner.name}</h2>
                  <p className="mt-1 font-mono text-xs text-zinc-500">{partner.category}</p>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                    {partner.description}
                  </p>
                </div>
                <div className="mt-6 border-t border-black/10 pt-4">
                  <GrafitButton href="/contact" variant="outline-light">
                    Request warm intro
                  </GrafitButton>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#171719] py-20 text-center text-white">
        <div className="grafit-shell">
          <h2 className="text-3xl font-normal tracking-tight sm:text-5xl">
            Turbocharge your launch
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
