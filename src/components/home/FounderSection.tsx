import Link from "next/link";
import { CheckCircle2, Mail, MapPin, MessageCircle } from "lucide-react";
import { PIXVARSE_BRAND } from "@/data/brand";
import { Crosshair } from "@/components/ui/Crosshair";
import { PixvarseButton } from "@/components/ui/PixvarseButton";
import { EditorialTextReveal } from "@/components/motion/EditorialTextReveal";
import { CinematicImageReveal } from "@/components/motion/CinematicImageReveal";
import { WordStaggerReveal } from "@/components/motion/WordStaggerReveal";
import { ContentBoxReveal } from "@/components/motion/ContentBoxReveal";

/**
 * Founder & CEO Profile Section
 *
 * Replace portrait easily by uploading Juel Rahman's photo to
 * /public/assets/images/ and updating PIXVARSE_BRAND.founder.portraitSrc
 * in src/data/brand.ts.
 */
export function FounderSection() {
  const { founder, contact, location } = PIXVARSE_BRAND;

  return (
    <section className="border-t border-black/10 bg-[#fafafa] py-24 text-[#171719] lg:py-32">
      <div className="grafit-shell">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-black/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
              FOUNDER-LED TECHNOLOGY AGENCY
            </p>
            <EditorialTextReveal as="h2" className="mt-3 text-4xl font-normal tracking-[-0.035em] sm:text-5xl">
              Led by {founder.name}.
            </EditorialTextReveal>
          </div>
          <div className="inline-flex items-center gap-2 border border-black/10 bg-white px-3.5 py-2 font-mono text-xs text-zinc-600">
            <MapPin strokeWidth={1.6} className="h-3.5 w-3.5 text-[#5b5bf6]" />
            <span>
              {location.display} · {location.coverage}
            </span>
          </div>
        </div>

        <div className="relative mt-12 grid grid-cols-1 border border-black/10 bg-white lg:grid-cols-12">
          <Crosshair size={10} className="pointer-events-none absolute -left-[5px] -top-[5px] z-10 text-zinc-400" />
          <Crosshair size={10} className="pointer-events-none absolute -right-[5px] -top-[5px] z-10 text-zinc-400" />
          <Crosshair size={10} className="pointer-events-none absolute -bottom-[5px] -left-[5px] z-10 text-zinc-400" />
          <Crosshair size={10} className="pointer-events-none absolute -bottom-[5px] -right-[5px] z-10 text-zinc-400" />

          {/* Left Column: Official Founder Portrait with Cinematic Reveal */}
          <div className="border-b border-black/10 bg-[#171719] p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
            <CinematicImageReveal direction="up" className="relative aspect-[4/5] w-full border border-white/15 bg-[#121215]">
              <img
                src={founder.portraitSrc}
                alt={founder.portraitAlt}
                width={480}
                height={600}
                className="h-full w-full object-cover object-top"
              />
            </CinematicImageReveal>
            <div className="mt-5 flex items-center justify-between text-xs text-zinc-300">
              <div>
                <div className="text-base font-medium text-white">{founder.name}</div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#a5b4fc]">
                  {founder.role}
                </div>
              </div>
              <span className="border border-white/15 bg-white/[0.05] px-2.5 py-1 font-mono text-[10px] text-zinc-300">
                DHAKA · GLOBAL
              </span>
            </div>
          </div>

          {/* Right Column: Verified Positioning, Technical Expertise & Direct Contact */}
          <ContentBoxReveal variant="editorial" className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-7">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#5b5bf6]">
                {founder.tagline}
              </span>
              <WordStaggerReveal
                text={founder.shortBio}
                as="p"
                className="mt-4 text-lg leading-relaxed text-zinc-800 sm:text-xl"
              />
              <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                {founder.extendedBio[0]}
              </p>

              <div className="mt-8">
                <h3 className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                  TECHNICAL LEADERSHIP &amp; CORE FOCUS
                </h3>
                <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {founder.focusAreas.map((area) => (
                    <li key={area} className="flex items-start gap-2.5 text-sm text-zinc-700">
                      <CheckCircle2 strokeWidth={1.65} className="mt-0.5 h-4 w-4 shrink-0 text-[#5b5bf6]" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-6">
              <div className="flex flex-wrap items-center gap-3">
                <PixvarseButton href="/about" variant="dark">
                  Full Founder Profile
                </PixvarseButton>
                <Link
                  href="/contact"
                  className="inline-flex items-center border border-black/15 px-4 py-2.5 text-xs font-medium text-[#171719] transition-colors hover:border-black/40"
                >
                  Work with Juel →
                </Link>
              </div>
              <div className="flex items-center gap-4 text-xs text-zinc-600">
                <a href={contact.mailtoPrimary} className="inline-flex items-center gap-1.5 hover:text-[#5b5bf6]">
                  <Mail strokeWidth={1.5} className="h-3.5 w-3.5" />
                  <span>{contact.primaryEmail}</span>
                </a>
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#5b5bf6]"
                >
                  <MessageCircle strokeWidth={1.5} className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </ContentBoxReveal>
        </div>
      </div>
    </section>
  );
}
