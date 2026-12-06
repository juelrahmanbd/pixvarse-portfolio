"use client";

import React from "react";
import Link from "next/link";
import { PIXVARSE_BRAND } from "@/data/brand";
import { PixvarseLogo } from "./PixvarseLogo";

export function PixvarseFooter({
  onOpenCookieSettings,
}: {
  onOpenCookieSettings?: () => void;
}) {
  return (
    <footer
      className="bg-dark-950 text-light-950 border-t border-white/10"
      aria-label="Site footer"
    >
      <div className="mx-auto w-[calc(100%-var(--site--margin,1.5rem)*2)] max-w-[90rem] py-16 md:py-20">
        {/* Top Row: Brand + Direct CTA */}
        <div className="flex flex-col gap-10 border-b border-white/10 pb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl space-y-4">
            <Link
              href="/"
              className="inline-flex items-center text-light-950 transition-opacity hover:opacity-80"
              aria-label="Pixvarse home"
            >
              <PixvarseLogo size="lg" />
            </Link>
            <p className="text-base leading-relaxed text-light-600">
              {PIXVARSE_BRAND.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex h-11 items-center gap-3 bg-light-950 px-5 text-sm font-medium text-dark-950 transition-colors hover:bg-light-800"
            >
              <span>Start a project</span>
              <span aria-hidden="true">→</span>
            </Link>
            <a
              href={PIXVARSE_BRAND.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 border border-white/20 px-5 text-sm font-medium text-light-950 transition-colors hover:border-white/50 hover:bg-white/5"
            >
              <span>WhatsApp: {PIXVARSE_BRAND.contact.whatsappNumber}</span>
            </a>
          </div>
        </div>

        {/* Navigation Columns */}
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5">
          {/* Services: Design & Development */}
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-widest text-light-500">
              Design &amp; Development
            </p>
            <ul className="space-y-2.5 text-sm text-light-800">
              <li>
                <Link href="/services/web-design" className="hover:text-white transition-colors">
                  Web Design
                </Link>
              </li>
              <li>
                <Link href="/services/branding" className="hover:text-white transition-colors">
                  Branding
                </Link>
              </li>
              <li>
                <Link href="/services/website-development" className="hover:text-white transition-colors">
                  Website Development
                </Link>
              </li>
              <li>
                <Link href="/services/webflow-development" className="hover:text-white transition-colors">
                  Webflow Development
                </Link>
              </li>
              <li>
                <Link href="/services/website-migration" className="hover:text-white transition-colors">
                  Website Migration
                </Link>
              </li>
            </ul>
          </div>

          {/* Services: Growth & Solutions */}
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-widest text-light-500">
              Growth &amp; AI
            </p>
            <ul className="space-y-2.5 text-sm text-light-800">
              <li>
                <Link href="/services/website-growth" className="hover:text-white transition-colors">
                  Website Growth
                </Link>
              </li>
              <li>
                <Link href="/services/cro" className="hover:text-white transition-colors">
                  CRO &amp; Experimentation
                </Link>
              </li>
              <li>
                <Link href="/services/seo-optimization" className="hover:text-white transition-colors">
                  SEO &amp; AEO
                </Link>
              </li>
              <li>
                <Link href="/services/ai-workflows" className="hover:text-white transition-colors">
                  AI Workflows
                </Link>
              </li>
              <li>
                <Link href="/services/ad-design" className="hover:text-white transition-colors">
                  Ads &amp; Creatives
                </Link>
              </li>
              <li>
                <Link href="/services/motion-video-design" className="hover:text-white transition-colors">
                  Motion &amp; Product Video
                </Link>
              </li>
            </ul>
          </div>

          {/* Portfolio & Work */}
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-widest text-light-500">
              Portfolio &amp; Solutions
            </p>
            <ul className="space-y-2.5 text-sm text-light-800">
              <li>
                <Link href="/case-studies" className="hover:text-white transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/solutions/ai-native-website" className="hover:text-white transition-colors">
                  AI-Native Website
                </Link>
              </li>
              <li>
                <Link href="/solutions/growth-cro" className="hover:text-white transition-colors">
                  Website Growth + CRO
                </Link>
              </li>
              <li>
                <Link href="/solutions/ads" className="hover:text-white transition-colors">
                  Ads &amp; Landing Pages
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Editorial */}
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-widest text-light-500">
              Company &amp; Editorial
            </p>
            <ul className="space-y-2.5 text-sm text-light-800">
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Editorial Blog
                </Link>
              </li>
              <li>
                <Link href="/clients" className="hover:text-white transition-colors">
                  Clients &amp; Leadership
                </Link>
              </li>
              <li>
                <Link href="/manifesto" className="hover:text-white transition-colors">
                  Manifesto
                </Link>
              </li>
              <li>
                <Link href="/partners" className="hover:text-white transition-colors">
                  Partners
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-white transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Contact */}
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-widest text-light-500">
              Contact
            </p>
            <ul className="space-y-3 text-sm text-light-800">
              <li>
                <span className="block text-xs text-light-500">General Inquiries</span>
                <a
                  href={`mailto:${PIXVARSE_BRAND.contact.email}`}
                  className="hover:text-white transition-colors"
                >
                  {PIXVARSE_BRAND.contact.email}
                </a>
              </li>
              <li>
                <span className="block text-xs text-light-500">Support</span>
                <a
                  href={`mailto:${PIXVARSE_BRAND.contact.supportEmail}`}
                  className="hover:text-white transition-colors"
                >
                  {PIXVARSE_BRAND.contact.supportEmail}
                </a>
              </li>
              <li>
                <span className="block text-xs text-light-500">WhatsApp</span>
                <a
                  href={PIXVARSE_BRAND.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {PIXVARSE_BRAND.contact.whatsappNumber}
                </a>
              </li>
              <li>
                <span className="block text-xs text-light-500">Location</span>
                <span>{PIXVARSE_BRAND.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-light-500 sm:flex-row sm:items-center sm:justify-between">
          <p>{PIXVARSE_BRAND.copyright}</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-light-950 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/gdpr" className="hover:text-light-950 transition-colors">
              GDPR
            </Link>
            {onOpenCookieSettings && (
              <button
                type="button"
                onClick={onOpenCookieSettings}
                className="cursor-pointer bg-transparent border-none p-0 text-xs text-light-500 hover:text-light-950 transition-colors"
              >
                Cookie settings
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
