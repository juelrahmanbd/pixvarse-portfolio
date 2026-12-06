import React from "react";
import Link from "next/link";
import { PIXVARSE_BRAND } from "@/data/brand";

interface FounderProfileSectionProps {
  variant?: "dark" | "light";
  compact?: boolean;
}

export function FounderProfileSection({
  variant = "dark",
  compact = false,
}: FounderProfileSectionProps) {
  const isDark = variant === "dark";

  return (
    <section
      aria-label="Founder and CEO"
      className={
        isDark
          ? "bg-dark-950 text-light-950 border-t border-white/10"
          : "bg-light-950 text-dark-950 border-t border-black/10"
      }
    >
      <div
        className={`mx-auto w-[calc(100%-var(--site--margin,1.5rem)*2)] max-w-[90rem] ${
          compact ? "py-14 md:py-16" : "py-20 md:py-24"
        }`}
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div
              className={`relative aspect-[4/5] max-w-md overflow-hidden border ${
                isDark ? "border-white/15 bg-dark-900" : "border-black/10 bg-light-900"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PIXVARSE_BRAND.founder.image}
                alt={PIXVARSE_BRAND.founder.imageAlt}
                className="h-full w-full object-cover object-top"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-brand-500">
              <span>Leadership</span>
            </div>

            <div className="space-y-2">
              <h2 className="text-3xl font-normal tracking-tight sm:text-4xl md:text-5xl">
                {PIXVARSE_BRAND.founder.name}
              </h2>
              <p
                className={`text-lg font-medium ${
                  isDark ? "text-light-600" : "text-dark-600"
                }`}
              >
                {PIXVARSE_BRAND.founder.fullTitle}
              </p>
            </div>

            <p
              className={`max-w-2xl text-base leading-relaxed sm:text-lg ${
                isDark ? "text-light-700" : "text-dark-700"
              }`}
            >
              {PIXVARSE_BRAND.founder.bio}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact"
                className={
                  isDark
                    ? "inline-flex h-11 items-center gap-3 bg-light-950 px-5 text-sm font-medium text-dark-950 transition-colors hover:bg-light-800"
                    : "inline-flex h-11 items-center gap-3 bg-dark-950 px-5 text-sm font-medium text-light-950 transition-colors hover:bg-dark-800"
                }
              >
                <span>Start a conversation</span>
                <span aria-hidden="true">→</span>
              </Link>
              <a
                href={`mailto:${PIXVARSE_BRAND.contact.email}`}
                className={`text-sm font-medium underline underline-offset-4 ${
                  isDark
                    ? "text-light-700 hover:text-white"
                    : "text-dark-700 hover:text-black"
                }`}
              >
                {PIXVARSE_BRAND.contact.email}
              </a>
              <a
                href={`tel:${PIXVARSE_BRAND.contact.phone}`}
                className={`text-sm font-medium underline underline-offset-4 ${
                  isDark
                    ? "text-light-700 hover:text-white"
                    : "text-dark-700 hover:text-black"
                }`}
              >
                {PIXVARSE_BRAND.contact.phone}
              </a>
              <span
                className={`text-sm ${
                  isDark ? "text-light-500" : "text-dark-500"
                }`}
              >
                {PIXVARSE_BRAND.location}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
