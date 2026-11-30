"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ChevronDown } from "lucide-react";
import { GrafitLogo } from "@/components/layout/Header";
import { GrafitButton } from "@/components/ui/GrafitButton";

const CONTACT_TESTIMONIALS = [
  {
    company: "Viktor.com",
    quote:
      "Grafit is the only agency I know that can handle the full web & growth design stack - landing pages, ads, emails design.",
    author: "Fryderyk Wiatrowski",
    role: "Co-founder at Viktor.com",
    metric: "3×",
    metricLabel: "Higher organic traffic",
  },
  {
    company: "Callstack",
    quote:
      "Thanks to Grafit, our site finally scales with us. Our marketing team can spin up new pages in hours.",
    author: "Mike Grabowski",
    role: "Founder & CTO at Callstack",
    metric: "+176%",
    metricLabel: "More conversions",
  },
  {
    company: "EigenPal (YC)",
    quote:
      "From brand framing to crisp product storytelling, Grafit shipped our launch website ahead of our Seed announcement.",
    author: "Founding Team",
    role: "EigenPal (YC)",
    metric: "$6M",
    metricLabel: "Seed round supported",
  },
];

const SERVICE_OPTIONS = [
  "AI-native Website Revamp",
  "Website Growth & CRO Retainer",
  "Ads Design & Landing Pages",
  "Enterprise Webflow Development",
  "Website Migration & SEO",
  "AI Workflows & Automation",
];

const BUDGET_RANGES = ["$10k – $15k", "$15k – $25k", "$25k – $50k", "$50k+"];
const SOURCES = ["LinkedIn", "Google Search", "Referral / VC", "Claude / AI Search", "SaaS Showcase"];

export default function ContactPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [email, setEmail] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [budget, setBudget] = useState("");
  const [source, setSource] = useState("");
  const [details, setDetails] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (s: string) => {
    setSelectedServices((prev) =>
      prev.includes(s) ? prev.filter((item) => item !== s) : [...prev, s]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid company email.");
      return;
    }
    if (selectedServices.length === 0 || !budget || !source) {
      setError("Please select needed services, project budget, and referral source.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const activeProof = CONTACT_TESTIMONIALS[activeTab];

  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      {/* Left Dark Panel */}
      <div className="relative flex flex-col justify-between overflow-hidden bg-[#171719] p-8 text-[#fafafa] sm:p-12 lg:p-14">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(234,88,12,0.12),transparent_55%)]" />

        <div className="relative z-10">
          <Link href="/" aria-label="Back to Grafit Home" className="inline-block text-white">
            <GrafitLogo className="h-[18px] w-auto" />
          </Link>

          <h1 className="mt-16 max-w-lg text-3xl font-normal leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl">
            Future-proof your website with a dedicated growth team
          </h1>

          {/* Testimonial + Metric Box */}
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-12">
            <div className="flex flex-col justify-between sm:col-span-7">
              <p className="text-sm leading-relaxed text-zinc-300">
                {activeProof.quote}
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center border border-white/15 bg-[#242429] font-mono text-xs text-[#818cf8]">
                  {activeProof.author
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <div className="text-sm font-medium text-white">{activeProof.author}</div>
                  <div className="text-xs text-zinc-400">{activeProof.role}</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between border border-white/15 bg-white/[0.04] p-6 sm:col-span-5">
              <div className="text-4xl font-normal tracking-tight text-white">
                {activeProof.metric}
              </div>
              <div className="mt-6 text-xs text-zinc-400">{activeProof.metricLabel}</div>
            </div>
          </div>

          {/* Client Tabs */}
          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-4">
            {CONTACT_TESTIMONIALS.map((item, idx) => (
              <button
                key={item.company}
                type="button"
                onClick={() => setActiveTab(idx)}
                className={`cursor-pointer border-t-2 pt-3 text-left text-xs font-medium transition-colors ${
                  activeTab === idx
                    ? "border-white text-white"
                    : "border-transparent text-zinc-500 hover:text-zinc-300"
                }`}
              >
                {item.company}
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Logo Bar */}
        <div className="relative z-10 mt-14">
          <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
            TRUSTED BY 150+ TECH MARKET LEADERS
          </p>
          <div className="mt-4 grid grid-cols-2 border border-white/10 sm:grid-cols-4">
            {[
              { name: "viktor", src: "/assets/logos/clients/viktor.svg" },
              { name: "{callstack}", src: "/assets/logos/clients/callstack.svg" },
              { name: "clay", src: "/assets/logos/clients/clay.svg" },
              { name: "twilio", src: "/assets/logos/clients/twilio.svg" },
            ].map((logo, idx) => (
              <div
                key={logo.name}
                className={`flex h-14 items-center justify-center px-3 ${
                  idx < 3 ? "border-b sm:border-b-0 sm:border-r border-white/10" : ""
                }`}
              >
                <img src={logo.src} alt={logo.name} width={100} height={18} className="h-4 w-auto opacity-75" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Light Form Panel */}
      <div className="flex flex-col justify-center bg-[#fafafa] p-8 text-[#171719] sm:p-14 lg:p-20">
        <div className="mx-auto w-full max-w-md">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-normal tracking-tight">Let’s talk growth</h2>
            <Link href="/" className="text-xs text-zinc-500 underline hover:text-[#171719]">
              ← Back home
            </Link>
          </div>

          {submitted ? (
            <div className="mt-8 border border-black/15 bg-white p-7 shadow-sm">
              <div className="flex items-center gap-2.5 text-[#5b5bf6]">
                <CheckCircle2 className="h-5 w-5" />
                <span className="text-base font-medium text-[#171719]">
                  Demo Inquiry Recorded Locally
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                This local recreation validates and simulates the inquiry flow without transmitting any form data to external servers or the reference website.
              </p>
              <div className="mt-4 space-y-1 border-t border-black/10 pt-4 font-mono text-xs text-zinc-600">
                <div>Email: {email}</div>
                <div>Services: {selectedServices.join(", ")}</div>
                <div>Budget: {budget}</div>
                <div>Source: {source}</div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setEmail("");
                  setSelectedServices([]);
                  setBudget("");
                  setSource("");
                  setDetails("");
                }}
                className="mt-6 cursor-pointer bg-[#171719] px-5 py-2.5 text-xs font-medium text-white"
              >
                Reset demo form
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
              <div>
                <label htmlFor="company-email" className="block text-xs font-medium text-zinc-800">
                  Company email*
                </label>
                <input
                  id="company-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@acme.io"
                  className="mt-1.5 w-full border border-black/15 bg-white px-4 py-3 text-sm text-[#171719] outline-none focus:border-[#5b5bf6]"
                />
              </div>

              {/* Multi-select Services */}
              <div className="relative">
                <label className="block text-xs font-medium text-zinc-800">
                  What’s needed?*
                </label>
                <button
                  type="button"
                  onClick={() => setServicesOpen((o) => !o)}
                  className="mt-1.5 flex w-full cursor-pointer items-center justify-between border border-black/15 bg-white px-4 py-3 text-left text-sm text-zinc-700"
                >
                  <span className="truncate">
                    {selectedServices.length > 0
                      ? selectedServices.join(", ")
                      : "Select services"}
                  </span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-zinc-500" />
                </button>
                {servicesOpen && (
                  <div className="mt-1 border border-black/15 bg-white p-2 shadow-lg">
                    {SERVICE_OPTIONS.map((opt) => (
                      <label
                        key={opt}
                        className="flex cursor-pointer items-center gap-2.5 px-3 py-2 text-xs hover:bg-neutral-50"
                      >
                        <input
                          type="checkbox"
                          checked={selectedServices.includes(opt)}
                          onChange={() => toggleService(opt)}
                          className="accent-[#5b5bf6]"
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="project-budget" className="block text-xs font-medium text-zinc-800">
                  Project budget (USD)*
                </label>
                <select
                  id="project-budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="mt-1.5 w-full border border-black/15 bg-white px-4 py-3 text-sm text-[#171719] outline-none focus:border-[#5b5bf6]"
                >
                  <option value="">Select range</option>
                  {BUDGET_RANGES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="hear-about" className="block text-xs font-medium text-zinc-800">
                  How did you hear about us?*
                </label>
                <select
                  id="hear-about"
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  className="mt-1.5 w-full border border-black/15 bg-white px-4 py-3 text-sm text-[#171719] outline-none focus:border-[#5b5bf6]"
                >
                  <option value="">Select one</option>
                  {SOURCES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="help-notes" className="block text-xs font-medium text-zinc-800">
                  How we can help?
                </label>
                <textarea
                  id="help-notes"
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Tell us about your project"
                  className="mt-1.5 w-full border border-black/15 bg-white px-4 py-3 text-sm text-[#171719] outline-none focus:border-[#5b5bf6]"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-red-600">
                  {error}
                </p>
              )}

              <GrafitButton type="submit" variant="dark" className="w-full">
                Book a call
              </GrafitButton>

              <p className="text-[11px] text-zinc-500">
                Simulated local form. Learn more in our{" "}
                <Link href="/privacy-policy" className="underline">
                  Privacy Policy
                </Link>
                .
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
