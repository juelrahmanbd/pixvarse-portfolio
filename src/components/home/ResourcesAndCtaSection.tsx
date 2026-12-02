"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowRight, Mail } from "lucide-react";
import { FINAL_CTA_HOME, RESOURCES_HOME } from "@/data/homepage";
import { PIXVARSE_BRAND } from "@/data/brand";
import { PixvarseButton } from "@/components/ui/PixvarseButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { EditorialTextReveal } from "@/components/motion/EditorialTextReveal";
import { CinematicImageReveal } from "@/components/motion/CinematicImageReveal";
import { prefersReducedMotion, registerGsapScrollTrigger } from "@/lib/motion";

export function ResourcesAndCtaSection() {
  const ctaSectionRef = useRef<HTMLElement | null>(null);
  const ctaHexRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const sec = ctaSectionRef.current;
    const hex = ctaHexRef.current;
    if (!sec || !hex || prefersReducedMotion() || !registerGsapScrollTrigger()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        hex,
        { scale: 0.86, rotation: -8 },
        {
          scale: 1.12,
          rotation: 6,
          ease: "none",
          scrollTrigger: {
            trigger: sec,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        }
      );
    }, sec);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Resources Bento */}
      <section className="bg-[#fafafa] py-24 text-[#171719] lg:py-32">
        <div className="grafit-shell">
          <div className="text-center">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
              {RESOURCES_HOME.eyebrow}
            </p>
            <EditorialTextReveal as="h2" className="mt-3 text-4xl font-normal tracking-[-0.03em] sm:text-5xl">
              {RESOURCES_HOME.headline}
            </EditorialTextReveal>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Large Featured Blog Card */}
            <Link
              href={RESOURCES_HOME.featuredPost.href}
              className="group relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-sm border border-black/10 bg-[radial-gradient(circle_at_70%_45%,#c7ceff_0%,#e2e6ff_48%,#f5f6ff_100%)] p-8 transition-transform duration-200 hover:-translate-y-0.5 lg:col-span-6"
            >
              <div className="bg-halftone-light pointer-events-none absolute inset-0 opacity-40" />
              <div className="relative z-10 flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 border border-black/15 bg-white/95 px-3.5 py-2 text-xs font-medium text-[#171719] shadow-xs">
                  <span>{RESOURCES_HOME.featuredPost.title}</span>
                  <ArrowRight strokeWidth={1.65} className="h-3.5 w-3.5" />
                </span>
              </div>
              <CinematicImageReveal parallax direction="up" className="relative z-10 my-5 border border-black/15 bg-[#171719]">
                <img
                  src="/assets/blog/blog-wordpress-arch.jpg"
                  alt="WordPress engineering editorial preview"
                  width={560}
                  height={240}
                  loading="lazy"
                  className="h-36 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </CinematicImageReveal>
              <div className="relative z-10">
                <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-600">
                  {RESOURCES_HOME.featuredPost.tag}
                </span>
                <div className="mt-2 flex items-end justify-between gap-4">
                  <p className="max-w-sm text-xl font-normal leading-snug text-[#171719]">
                    {RESOURCES_HOME.cards[0].title}
                  </p>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#171719] text-white transition-transform group-hover:translate-x-0.5">
                    <ArrowRight strokeWidth={1.65} className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>

            {/* Right Stacked Cards */}
            <div className="flex flex-col gap-6 lg:col-span-6">
              {/* Showcases Card */}
              <Link
                href="/case-studies"
                className="group relative flex flex-1 flex-col justify-between overflow-hidden rounded-sm border border-black/10 bg-white p-8 transition-colors hover:border-black/30"
              >
                <div className="max-w-xs">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                    {RESOURCES_HOME.cards[1].label}
                  </span>
                  <h3 className="mt-3 text-xl font-normal leading-snug">
                    {RESOURCES_HOME.cards[1].title}
                  </h3>
                </div>
                <div className="mt-6 flex items-end justify-between gap-4">
                  <img
                    src="/assets/mockups/pixvarse-wordpress-corporate.jpg"
                    alt="Pixvarse WordPress architecture preview"
                    width={240}
                    height={140}
                    loading="lazy"
                    className="h-24 w-44 border border-black/10 object-cover shadow-md transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-[1.03]"
                  />
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#171719] text-white transition-transform group-hover:translate-x-0.5">
                    <ArrowRight strokeWidth={1.65} className="h-4 w-4" />
                  </span>
                </div>
              </Link>

              {/* WordPress & Custom Stack Card */}
              <Link
                href="/services/wordpress-development"
                className="group relative flex flex-1 flex-col justify-between overflow-hidden rounded-sm border border-black/10 bg-white p-8 transition-colors hover:border-black/30"
              >
                <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
                  <div className="sm:col-span-6">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                      WORDPRESS FLAGSHIP
                    </span>
                    <h3 className="mt-3 text-xl font-normal leading-snug">
                      Custom themes, Elementor, Divi 5 &amp; WooCommerce.
                    </h3>
                  </div>
                  <div className="flex items-end justify-end gap-3 sm:col-span-6">
                    <div className="relative flex items-center">
                      <div className="hidden h-24 w-8 -mr-2 border border-black/15 bg-zinc-200/80 sm:block" />
                      <div className="hidden h-28 w-10 -mr-2 border border-black/15 bg-zinc-100 sm:block" />
                      <div className="relative z-10 w-full max-w-[195px] border border-black/15 bg-[#171719] p-3 text-white shadow-lg transition-transform duration-300 group-hover:-translate-y-1">
                        <div className="font-mono text-[9px] text-zinc-400">PIXVARSE CORE</div>
                        <div className="mt-1 font-mono text-[9px] text-[#818cf8]">WORDPRESS</div>
                        <div className="mt-1 text-lg font-normal">Clean &amp; Hardened</div>
                      </div>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#171719] text-white transition-transform group-hover:translate-x-0.5">
                      <ArrowRight strokeWidth={1.65} className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final Dark CTA */}
      <section ref={ctaSectionRef} className="relative overflow-hidden border-t border-white/10 bg-[#171719] py-24 text-center text-[#fafafa] lg:py-32">
        {/* Subtle Hexagon Brand Emblem Background */}
        <svg
          ref={ctaHexRef}
          viewBox="0 0 600 320"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mx-auto h-full w-full max-w-4xl opacity-[0.07]"
        >
          <polygon
            points="300,30 430,105 430,215 300,290 170,215 170,105"
            stroke="#818cf8"
            strokeWidth="18"
            strokeLinejoin="round"
          />
        </svg>

        <div
          aria-hidden="true"
          className="bg-infinite-drift pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_50%,rgba(91,91,246,0.14),transparent_72%)]"
        />
        <div className="grafit-shell relative z-10">
          <div className="inline-flex items-center gap-2 border border-white/15 bg-[#1d1d21] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-widest text-zinc-300">
            <span className="status-pulse-dot h-2 w-2 rounded-full bg-[#818cf8]" />
            <span>{FINAL_CTA_HOME.badge}</span>
          </div>
          <EditorialTextReveal as="h2" className="mx-auto mt-6 max-w-2xl text-4xl font-normal tracking-[-0.035em] text-white sm:text-[3.5rem] sm:leading-[1.08]">
            {FINAL_CTA_HOME.headline}
          </EditorialTextReveal>
          <p className="mx-auto mt-4 max-w-lg text-base text-zinc-400">
            {FINAL_CTA_HOME.subheadline}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <PixvarseButton href={FINAL_CTA_HOME.ctaHref} variant="light">
              {FINAL_CTA_HOME.ctaLabel}
            </PixvarseButton>
            <WhatsAppButton />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-zinc-400">
            <a href={PIXVARSE_BRAND.contact.mailtoPrimary} className="inline-flex items-center gap-1.5 hover:text-white">
              <Mail strokeWidth={1.5} className="h-3.5 w-3.5 text-[#818cf8]" />
              <span>{PIXVARSE_BRAND.contact.primaryEmail}</span>
            </a>
            <a href={PIXVARSE_BRAND.contact.mailtoSupport} className="inline-flex items-center gap-1.5 hover:text-white">
              <Mail strokeWidth={1.5} className="h-3.5 w-3.5 text-zinc-500" />
              <span>Support: {PIXVARSE_BRAND.contact.supportEmail}</span>
            </a>
          </div>

          <div className="mt-14">
            <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
              CORE ECOSYSTEMS WE ENGINEER IN PRODUCTION
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-8">
              {[
                { name: "WordPress", src: "/assets/logos/tech/wordpress.svg" },
                { name: "Elementor Pro", src: "/assets/logos/tech/elementor.svg" },
                { name: "Divi 5", src: "/assets/logos/tech/divi5.svg" },
                { name: "Next.js", src: "/assets/logos/tech/nextjs.svg" },
              ].map((stack) => (
                <img
                  key={stack.name}
                  src={stack.src}
                  alt={stack.name}
                  width={120}
                  height={24}
                  className="h-6 w-auto opacity-85"
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
