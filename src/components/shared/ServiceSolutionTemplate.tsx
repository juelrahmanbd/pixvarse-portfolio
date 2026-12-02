"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, X } from "lucide-react";
import type { ServiceOrSolutionPage } from "@/data/services";
import { PARTNERSHIP_PILLARS_HOME, TRUSTED_LOGOS_GRID } from "@/data/homepage";
import { CASE_STUDIES } from "@/data/work";
import { PIXVARSE_BRAND } from "@/data/brand";
import { PixvarseButton } from "@/components/ui/PixvarseButton";
import { LocalVideoPlayer } from "@/components/shared/LocalVideoPlayer";
import { EditorialTextReveal } from "@/components/motion/EditorialTextReveal";

export function ServiceSolutionTemplate({ data }: { data: ServiceOrSolutionPage }) {
  const [activeDeliverable, setActiveDeliverable] = useState(0);
  const [activeQuote, setActiveQuote] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const heroBg =
    data.heroTheme === "magenta"
      ? "bg-[radial-gradient(circle_at_72%_68%,#f43f9e_0%,#701a75_46%,#171719_85%)]"
      : data.heroTheme === "indigo"
      ? "bg-[radial-gradient(circle_at_68%_36%,rgba(79,70,229,0.55)_0%,#1e1b4b_48%,#171719_85%)]"
      : data.heroTheme === "emerald"
      ? "bg-[radial-gradient(circle_at_70%_45%,rgba(16,185,129,0.38)_0%,#064e3b_45%,#171719_85%)]"
      : "bg-[#171719]";

  const currentDeliverable = data.deliverables[activeDeliverable] ?? data.deliverables[0];
  const currentPillar = PARTNERSHIP_PILLARS_HOME[activeQuote] ?? PARTNERSHIP_PILLARS_HOME[0];

  return (
    <div>
      {/* Dark Theme Hero */}
      <section className={`relative overflow-hidden pt-32 pb-16 text-[#fafafa] lg:pt-40 ${heroBg}`}>
        <div aria-hidden="true" className="bg-infinite-drift pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_75%_35%,rgba(129,140,248,0.16),transparent_70%)]" />
        <div className="pointer-events-none absolute inset-0 bg-halftone-dark opacity-45" />
        <div className="grafit-shell relative z-10">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-300 sm:text-sm">
                {data.eyebrow}
              </h1>
              <EditorialTextReveal as="h2" immediate delay={0.05} className="mt-4 text-4xl font-normal leading-[1.05] tracking-[-0.03em] text-white sm:text-6xl">
                {data.headline}
              </EditorialTextReveal>
            </div>

            <div className="lg:col-span-5 lg:pl-8">
              {data.kind === "solution" ? (
                <div className="mb-6 grid grid-cols-2 gap-3">
                  <div className="border border-white/15 bg-[#171719]/80 p-4 backdrop-blur-md">
                    <div className="font-mono text-[10px] text-[#818cf8]">WORDPRESS + CORE</div>
                    <div className="mt-2 text-xl font-medium">Custom &amp; Lean</div>
                    <div className="text-[11px] text-zinc-400">Zero plugin bloat</div>
                  </div>
                  <div className="border border-white/15 bg-[#171719]/80 p-4 backdrop-blur-md">
                    <div className="font-mono text-[10px] text-emerald-400">SEO + VITALS</div>
                    <div className="mt-2 text-xl font-medium">301 + Schema</div>
                    <div className="text-[11px] text-zinc-400">Protected transitions</div>
                  </div>
                </div>
              ) : null}
              <p className="text-base leading-relaxed text-zinc-200">{data.subheadline}</p>
              <div className="mt-6">
                <PixvarseButton href="/contact" variant="light">
                  {data.ctaLabel}
                </PixvarseButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Light Technology Ecosystem Strip */}
      <section className="border-b border-black/10 bg-[#fafafa] text-[#171719]">
        <div className="grafit-shell">
          <div className="grid grid-cols-2 border-x border-black/10 sm:grid-cols-5">
            {TRUSTED_LOGOS_GRID.row1.map((item, idx) =>
              item.type === "label" ? (
                <div
                  key={item.name}
                  className="col-span-2 flex h-20 items-center justify-center border-b border-black/10 px-4 text-center font-mono text-[10px] uppercase tracking-widest text-zinc-500 sm:col-span-1 sm:border-r"
                >
                  CORE CAPABILITY STACK
                </div>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex h-20 items-center justify-center border-b border-black/10 bg-[#171719]/[0.88] px-4 transition-colors hover:bg-[#171719] ${
                    idx < 4 ? "sm:border-r" : ""
                  } ${idx % 2 === 0 ? "border-r sm:border-r" : ""}`}
                >
                  <img
                    src={item.logoSrc}
                    alt={item.name}
                    width={132}
                    height={28}
                    className="h-6 w-auto opacity-90 transition-opacity hover:opacity-100"
                  />
                </Link>
              )
            )}
          </div>
        </div>
      </section>

      {/* Motion Reel Section on Motion Design page */}
      {data.slug === "motion-video-design" && (
        <section className="bg-[#171719] py-16 text-[#fafafa]">
          <div className="grafit-shell">
            <div className="mb-6">
              <p className="font-mono text-xs uppercase tracking-widest text-[#818cf8]">
                LOCAL MOTION REEL PREVIEW
              </p>
              <h3 className="mt-2 text-2xl font-normal">Product motion &amp; UI engineering</h3>
            </div>
            <LocalVideoPlayer title="Pixvarse Motion & Interactive UI Reel" />
          </div>
        </section>
      )}

      {/* Metrics Strip + System Architecture Diagram (Light) */}
      <section className="bg-[#fafafa] py-16 text-[#171719] lg:py-20">
        <div className="grafit-shell">
          <div className="grid grid-cols-1 border border-black/10 bg-white sm:grid-cols-3 sm:divide-x sm:divide-black/10">
            {data.metrics.map((m) => (
              <div key={m.label} className="border-b border-black/10 p-8 sm:border-b-0">
                <div className="text-4xl font-normal tracking-tight text-[#171719] sm:text-5xl">
                  {m.value}
                </div>
                <p className="mt-2 text-sm text-zinc-600">{m.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 items-center gap-8 border border-black/10 bg-[#171719] p-6 text-white lg:grid-cols-12 lg:p-10">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#818cf8]">
                SYSTEM ARCHITECTURE
              </p>
              <h3 className="mt-3 text-2xl font-normal tracking-tight sm:text-3xl">
                {data.sectionTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Every engagement leaves behind a clean, documented, component-based architecture so your marketing and engineering teams move faster post-launch.
              </p>
            </div>
            <div className="lg:col-span-7">
              <img
                src={
                  data.kind === "solution"
                    ? "/assets/services/ai-native-architecture.svg"
                    : "/assets/services/design-system-grid.svg"
                }
                alt={`${data.eyebrow} architecture diagram`}
                width={640}
                height={360}
                loading="lazy"
                className="w-full border border-white/10 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Dark Interactive Deliverables + Phases */}
      <section className="bg-[#171719] py-20 text-[#fafafa] lg:py-28">
        <div className="grafit-shell">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#818cf8]">
            DELIVERABLES & EXECUTION
          </p>
          <h3 className="mt-3 max-w-2xl text-3xl font-normal tracking-tight sm:text-5xl">
            {data.sectionLead}
          </h3>

          <div className="mt-12 grid grid-cols-1 border border-white/10 lg:grid-cols-12">
            <div className="divide-y divide-white/10 border-b border-white/10 lg:col-span-5 lg:border-b-0 lg:border-r">
              {data.deliverables.map((item, idx) => {
                const isActive = idx === activeDeliverable;
                return (
                  <button
                    key={item.number}
                    type="button"
                    onClick={() => setActiveDeliverable(idx)}
                    className={`flex w-full cursor-pointer items-center justify-between px-6 py-5 text-left transition-colors ${
                      isActive ? "bg-[#23232a] text-white" : "text-zinc-400 hover:bg-white/[0.03] hover:text-zinc-200"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-xs text-[#818cf8]">{item.number}</span>
                      <span className="text-base font-medium">{item.title}</span>
                    </div>
                    <ArrowRight
                      strokeWidth={1.65}
                      className={`h-4 w-4 transition-transform ${
                        isActive ? "translate-x-1 text-[#818cf8]" : "opacity-40"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col justify-between bg-[#1d1d22] p-8 sm:p-10 lg:col-span-7">
              <div>
                <span className="font-mono text-xs text-[#818cf8]">
                  DELIVERABLE {currentDeliverable.number}
                </span>
                <h4 className="mt-3 text-2xl font-normal text-white sm:text-3xl">
                  {currentDeliverable.title}
                </h4>
                <p className="mt-4 text-base leading-relaxed text-zinc-300">
                  {currentDeliverable.description}
                </p>
                <ul className="mt-8 space-y-3 border-t border-white/10 pt-6">
                  {currentDeliverable.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-3 text-sm text-zinc-200">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center bg-[#5b5bf6]/20 text-[#818cf8]">
                        <Check strokeWidth={1.75} className="h-3.5 w-3.5" />
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 pt-4">
                <PixvarseButton href="/contact" variant="light">
                  Book a consultation
                </PixvarseButton>
              </div>
            </div>
          </div>

          {/* 3-Phase Execution Strip */}
          <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {data.phases.map((phase) => (
              <div key={phase.step} className="border border-white/10 bg-[#1c1c21] p-7">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  <span className="text-[#818cf8]">{phase.step}</span>
                  <span>{phase.duration}</span>
                </div>
                <h4 className="mt-4 text-xl font-normal text-white">{phase.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{phase.description}</p>
              </div>
            ))}
          </div>

          {/* Legacy Template Build vs Pixvarse Engineering (for Solutions) */}
          {data.kind === "solution" && (
            <div className="mt-16 grid grid-cols-1 border border-white/10 md:grid-cols-2">
              <div className="border-b border-white/10 bg-[#18181b] p-8 md:border-b-0 md:border-r">
                <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                  TYPICAL BLOATED BUILD
                </p>
                <ul className="mt-6 space-y-3 text-sm text-zinc-400">
                  {[
                    "Heavy multi-plugin themes hurting Core Web Vitals",
                    "Account-manager layers isolating engineers",
                    "Fragile live edits with no staging QA",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <X strokeWidth={1.75} className="h-4 w-4 shrink-0 text-red-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#1e1e26] p-8">
                <p className="font-mono text-xs uppercase tracking-widest text-[#818cf8]">
                  PIXVARSE ENGINEERING SYSTEM
                </p>
                <ul className="mt-6 space-y-3 text-sm text-zinc-100">
                  {[
                    "Modular WordPress (ACF/Elementor/Divi 5) or Next.js blocks",
                    "Direct senior engineering & founder collaboration",
                    "Staging-verified security, schema & clean Git IP ownership",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <Check strokeWidth={1.75} className="h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Partnership Standards Switcher */}
          <div className="mt-16 border border-white/10 bg-[#1d1d21] p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
              <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                PIXVARSE ENGINEERING PILLARS
              </span>
              <div className="flex flex-wrap gap-2">
                {PARTNERSHIP_PILLARS_HOME.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveQuote(idx)}
                    className={`cursor-pointer border px-3 py-1.5 text-xs ${
                      activeQuote === idx
                        ? "border-white bg-white text-[#171719]"
                        : "border-white/15 text-zinc-400 hover:text-white"
                    }`}
                  >
                    {t.tabLabel}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <blockquote className="text-lg leading-relaxed text-zinc-100 lg:col-span-8">
                {currentPillar.quote}
                <footer className="mt-4 text-xs text-zinc-400">
                  — {currentPillar.author}, {currentPillar.role}
                </footer>
              </blockquote>
              <div className="border border-white/10 bg-[#171719] p-6 text-center lg:col-span-4">
                <div className="text-3xl font-normal text-white">{currentPillar.metricValue}</div>
                <div className="mt-1 text-xs text-zinc-400">{currentPillar.metricLabel}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Architecture Showcases Strip */}
      <section className="border-b border-black/10 bg-[#fafafa] py-16 text-[#171719]">
        <div className="grafit-shell">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-normal tracking-tight">Architecture showcases</h3>
            <Link href="/case-studies" className="text-xs font-medium underline underline-offset-4">
              All demo showcases →
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CASE_STUDIES.slice(0, 3).map((cs) => (
              <Link
                key={cs.slug}
                href={`/case-studies/${cs.slug}`}
                className="group border border-black/10 bg-white p-5 transition-colors hover:border-black/30"
              >
                <img
                  src={cs.mockupImage}
                  alt={`${cs.brand} architecture mockup`}
                  width={720}
                  height={420}
                  loading="lazy"
                  className="mb-4 w-full border border-black/10 object-cover"
                />
                <div className="font-mono text-[10px] uppercase text-[#5b5bf6]">{cs.brand}</div>
                <h4 className="mt-1.5 text-base font-medium leading-snug group-hover:text-[#5b5bf6]">
                  {cs.headline}
                </h4>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Light FAQ Accordion */}
      <section className="bg-[#fafafa] py-20 text-[#171719]">
        <div className="grafit-shell max-w-4xl">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">FAQ</p>
          <h3 className="mt-3 text-3xl font-normal tracking-tight sm:text-4xl">
            Common questions
          </h3>
          <div className="mt-8 divide-y divide-black/10 border-y border-black/10">
            {data.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-base font-medium sm:text-lg"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      strokeWidth={1.65}
                      className={`h-5 w-5 shrink-0 text-zinc-500 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm leading-relaxed text-zinc-600">{faq.answer}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-white/10 bg-[#171719] py-20 text-center text-white">
        <div className="grafit-shell">
          <h3 className="text-3xl font-normal tracking-tight sm:text-5xl">
            Let’s build something together.
          </h3>
          <p className="mx-auto mt-3 max-w-md text-sm text-zinc-400">
            Based in {PIXVARSE_BRAND.location.display}. Reach us directly at{" "}
            <a href={PIXVARSE_BRAND.contact.mailtoPrimary} className="underline hover:text-white">
              {PIXVARSE_BRAND.contact.primaryEmail}
            </a>{" "}
            or{" "}
            <a href={PIXVARSE_BRAND.contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
              WhatsApp {PIXVARSE_BRAND.contact.whatsappDisplay}
            </a>.
          </p>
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
