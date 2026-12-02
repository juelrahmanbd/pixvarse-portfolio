import type { Metadata } from "next";
import { FounderSection } from "@/components/home/FounderSection";
import { PIXVARSE_BRAND } from "@/data/brand";
import { Crosshair } from "@/components/ui/Crosshair";
import { PixvarseButton } from "@/components/ui/PixvarseButton";
import { EditorialTextReveal } from "@/components/motion/EditorialTextReveal";
import { CinematicImageReveal } from "@/components/motion/CinematicImageReveal";

export const metadata: Metadata = {
  title: "About Juel Rahman — Founder & CEO of Pixvarse | Dhaka, Bangladesh",
  description:
    "Meet Juel Rahman, Founder & CEO of Pixvarse — a digital development and flagship WordPress agency based in Dhaka, Bangladesh serving businesses and partner agencies worldwide.",
  alternates: { canonical: `${PIXVARSE_BRAND.siteUrl}/about` },
};

export default function AboutPage() {
  const { founder, location } = PIXVARSE_BRAND;

  return (
    <div>
      <section className="bg-[#171719] pt-36 pb-20 text-[#fafafa]">
        <div className="grafit-shell">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#818cf8]">
            ABOUT PIXVARSE // LEADERSHIP &amp; VISION
          </p>
          <EditorialTextReveal as="h1" immediate className="mt-4 max-w-4xl text-4xl font-normal leading-[1.08] tracking-[-0.03em] sm:text-6xl">
            Founder-led digital engineering from {location.display} to the world.
          </EditorialTextReveal>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            {founder.shortBio}
          </p>
        </div>
      </section>

      <FounderSection />

      <section className="border-t border-black/10 bg-white py-20 text-[#171719]">
        <div className="grafit-shell max-w-4xl">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
            AGENCY VISION &amp; BIOGRAPHY DETAILS
          </p>
          <h2 className="mt-3 text-3xl font-normal tracking-tight">
            Why we build without bloat
          </h2>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-zinc-600">
            {founder.extendedBio.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          <div className="relative mt-10 border border-black/10 bg-[#171719] p-2">
            <Crosshair size={10} className="pointer-events-none absolute -left-[5px] -top-[5px] z-10 text-zinc-400" />
            <Crosshair size={10} className="pointer-events-none absolute -right-[5px] -top-[5px] z-10 text-zinc-400" />
            <CinematicImageReveal parallax direction="up">
              <img
                src="/assets/images/pixvarse-studio-workspace.jpg"
                alt="Pixvarse digital engineering workspace in Dhaka"
                width={960}
                height={540}
                className="aspect-[16/9] w-full object-cover"
              />
            </CinematicImageReveal>
          </div>

          <div className="mt-10 border border-black/10 bg-[#fafafa] p-6">
            <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              CONFIGURABLE FOUNDER CONFIRMATION SLOTS
            </h3>
            <dl className="mt-4 space-y-3 text-sm">
              {founder.confirmationFields.map((item) => (
                <div key={item.label} className="flex flex-col justify-between gap-1 border-b border-black/10 pb-2 sm:flex-row">
                  <dt className="font-medium text-[#171719]">{item.label}</dt>
                  <dd className="text-zinc-600">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-10">
            <PixvarseButton href="/contact" variant="dark">
              Discuss a Project with Juel
            </PixvarseButton>
          </div>
        </div>
      </section>
    </div>
  );
}
