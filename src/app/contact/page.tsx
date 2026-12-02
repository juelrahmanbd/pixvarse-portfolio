"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ChevronDown, Mail, MapPin, MessageCircle } from "lucide-react";
import { PixvarseLogo } from "@/components/ui/PixvarseLogo";
import { PixvarseButton } from "@/components/ui/PixvarseButton";
import { PIXVARSE_BRAND } from "@/data/brand";
import { PARTNERSHIP_PILLARS_HOME } from "@/data/homepage";
import { EditorialTextReveal } from "@/components/motion/EditorialTextReveal";

const INQUIRY_PATHS = [
  "WordPress project inquiry",
  "Website development inquiry",
  "Software development inquiry",
  "Digital growth inquiry",
];

const SERVICE_OPTIONS = [
  "Custom WordPress Development",
  "Elementor / Divi 5 Build",
  "WooCommerce E-Commerce",
  "Custom Web / Next.js / Laravel",
  "Web Design & UI/UX",
  "WordPress SEO / Speed / Maintenance",
];

const BUDGET_RANGES = ["Under $1,500", "$1,500 – $5,000", "$5,000 – $15,000", "$15,000+", "Need scope estimate"];

export default function ContactPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [inquiryType, setInquiryType] = useState(INQUIRY_PATHS[0]);
  const [selectedServices, setSelectedServices] = useState<string[]>(["Custom WordPress Development"]);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [budget, setBudget] = useState("");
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
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (selectedServices.length === 0 || !budget || !details.trim()) {
      setError("Please select at least one service, project budget range, and project details.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const activeProof = PARTNERSHIP_PILLARS_HOME[activeTab] ?? PARTNERSHIP_PILLARS_HOME[0];

  const encodedSubject = encodeURIComponent(`[Pixvarse] ${inquiryType} — ${name || "Project Inquiry"}`);
  const encodedBody = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nCompany: ${company || "N/A"}\nInquiry Type: ${inquiryType}\nServices: ${selectedServices.join(", ")}\nBudget: ${budget}\n\nProject Details:\n${details}`
  );
  const mailtoDraftHref = `${PIXVARSE_BRAND.contact.mailtoPrimary}?subject=${encodedSubject}&body=${encodedBody}`;
  const whatsappDraftHref = `${PIXVARSE_BRAND.contact.whatsappUrl}?text=${encodeURIComponent(
    `Hi Pixvarse, I'm ${name || "inquiring"} (${email || ""}). Inquiry: ${inquiryType}. Services: ${selectedServices.join(", ")}. Budget: ${budget}. ${details}`
  )}`;

  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      {/* Left Dark Panel */}
      <div className="relative flex flex-col justify-between overflow-hidden bg-[#171719] p-8 text-[#fafafa] sm:p-12 lg:p-14">
        <div aria-hidden="true" className="bg-infinite-drift pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(91,91,246,0.18),transparent_55%)]" />
        <div aria-hidden="true" className="bg-infinite-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white to-transparent" />

        <div className="relative z-10">
          <Link href="/" aria-label="Back to Pixvarse Home" className="inline-block text-white">
            <PixvarseLogo tone="light" />
          </Link>

          <EditorialTextReveal as="h1" immediate className="mt-14 max-w-lg text-3xl font-normal leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl">
            Let&apos;s build something together.
          </EditorialTextReveal>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400">
            Start a WordPress flagship build, custom website revamp, software application, or technical SEO &amp; growth partnership directly with Juel Rahman’s engineering team.
          </p>

          {/* Direct Official Contact Channels */}
          <div className="mt-8 grid grid-cols-1 gap-3 border border-white/10 bg-white/[0.03] p-5 sm:grid-cols-2">
            <a href={PIXVARSE_BRAND.contact.mailtoPrimary} className="group flex items-start gap-3">
              <Mail strokeWidth={1.6} className="mt-0.5 h-4 w-4 shrink-0 text-[#818cf8]" />
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">PRIMARY EMAIL</div>
                <div className="text-sm text-white group-hover:text-[#a5b4fc]">{PIXVARSE_BRAND.contact.primaryEmail}</div>
              </div>
            </a>
            <a href={PIXVARSE_BRAND.contact.mailtoSupport} className="group flex items-start gap-3">
              <Mail strokeWidth={1.6} className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">SUPPORT EMAIL</div>
                <div className="text-sm text-white group-hover:text-[#a5b4fc]">{PIXVARSE_BRAND.contact.supportEmail}</div>
              </div>
            </a>
            <a
              href={PIXVARSE_BRAND.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3"
            >
              <MessageCircle strokeWidth={1.6} className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">WHATSAPP DIRECT</div>
                <div className="text-sm text-white group-hover:text-emerald-300">{PIXVARSE_BRAND.contact.whatsappDisplay}</div>
              </div>
            </a>
            <div className="flex items-start gap-3">
              <MapPin strokeWidth={1.6} className="mt-0.5 h-4 w-4 shrink-0 text-[#818cf8]" />
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">LOCATION</div>
                <div className="text-sm text-white">{PIXVARSE_BRAND.location.display}</div>
              </div>
            </div>
          </div>

          {/* Partnership Standards Card */}
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-12">
            <div className="flex flex-col justify-between sm:col-span-7">
              <p className="text-sm leading-relaxed text-zinc-300">
                {activeProof.quote}
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="h-11 w-11 shrink-0 overflow-hidden border border-white/20 bg-[#242429]">
                  <img
                    src={PIXVARSE_BRAND.founder.portraitSrc}
                    alt={PIXVARSE_BRAND.founder.portraitAlt}
                    width={44}
                    height={44}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div>
                  <div className="text-sm font-medium text-white">{activeProof.author}</div>
                  <div className="text-xs text-zinc-400">{activeProof.role}</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between border border-white/15 bg-white/[0.04] p-6 sm:col-span-5">
              <div className="text-3xl font-normal tracking-tight text-white">
                {activeProof.metricValue}
              </div>
              <div className="mt-4 text-xs text-zinc-400">{activeProof.metricSub}</div>
            </div>
          </div>

          {/* Pillar Tabs */}
          <div className="mt-6 grid grid-cols-3 gap-4 border-t border-white/10 pt-4">
            {PARTNERSHIP_PILLARS_HOME.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(idx)}
                className={`cursor-pointer border-t-2 pt-3 text-left text-xs font-medium transition-colors ${
                  activeTab === idx
                    ? "border-white text-white"
                    : "border-transparent text-zinc-500 hover:text-zinc-300"
                }`}
              >
                {item.tabLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Core Tech Stack Strip */}
        <div className="relative z-10 mt-12">
          <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
            CORE STACK &amp; SPECIALIZATION
          </p>
          <div className="mt-4 grid grid-cols-2 border border-white/10 sm:grid-cols-4">
            {[
              { name: "WordPress", src: "/assets/logos/tech/wordpress.svg" },
              { name: "Elementor Pro", src: "/assets/logos/tech/elementor.svg" },
              { name: "Divi 5", src: "/assets/logos/tech/divi5.svg" },
              { name: "Next.js", src: "/assets/logos/tech/nextjs.svg" },
            ].map((logo, idx) => (
              <div
                key={logo.name}
                className={`flex h-14 items-center justify-center px-3 ${
                  idx < 3 ? "border-b border-white/10 sm:border-b-0 sm:border-r" : ""
                }`}
              >
                <img src={logo.src} alt={logo.name} width={110} height={22} className="h-5 w-auto opacity-85" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Light Form Panel */}
      <div className="flex flex-col justify-center bg-[#fafafa] p-8 text-[#171719] sm:p-14 lg:p-16">
        <div className="mx-auto w-full max-w-md">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-normal tracking-tight">Project Inquiry</h2>
            <Link href="/" className="text-xs text-zinc-500 underline hover:text-[#171719]">
              ← Back home
            </Link>
          </div>

          {/* Quick Inquiry Type Selector */}
          <div className="mt-6 flex flex-wrap gap-2">
            {INQUIRY_PATHS.map((path) => (
              <button
                key={path}
                type="button"
                onClick={() => setInquiryType(path)}
                className={`cursor-pointer border px-3 py-1.5 text-[11px] transition-colors ${
                  inquiryType === path
                    ? "border-[#171719] bg-[#171719] text-white"
                    : "border-black/15 bg-white text-zinc-600 hover:border-black/40"
                }`}
              >
                {path}
              </button>
            ))}
          </div>

          {submitted ? (
            <div className="mt-6 border border-black/15 bg-white p-7 shadow-sm">
              <div className="flex items-center gap-2.5 text-[#5b5bf6]">
                <CheckCircle2 className="h-5 w-5" />
                <span className="text-base font-medium text-[#171719]">
                  Project Brief Validated &amp; Prepared
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                Frontend validation succeeded. Because a live SMTP/CRM backend endpoint is not yet connected, dispatch your brief directly with one click via Email or WhatsApp below:
              </p>
              <div className="mt-4 space-y-1 border-t border-black/10 pt-4 font-mono text-xs text-zinc-700">
                <div>Name: {name}</div>
                <div>Email: {email}</div>
                <div>Company: {company || "—"}</div>
                <div>Inquiry: {inquiryType}</div>
                <div>Services: {selectedServices.join(", ")}</div>
                <div>Budget: {budget}</div>
              </div>
              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={mailtoDraftHref}
                  className="inline-flex flex-1 items-center justify-center gap-2 bg-[#171719] px-4 py-3 text-xs font-medium text-white hover:bg-[#27272a]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Send via Email</span>
                </a>
                <a
                  href={whatsappDraftHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 border border-black/20 bg-white px-4 py-3 text-xs font-medium text-[#171719] hover:border-black"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Send via WhatsApp</span>
                </a>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setEmail("");
                  setCompany("");
                  setBudget("");
                  setDetails("");
                }}
                className="mt-4 cursor-pointer text-xs text-zinc-500 underline hover:text-[#171719]"
              >
                Reset inquiry form
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-800">
                    Your name*
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Juel Rahman"
                    className="mt-1.5 w-full border border-black/15 bg-white px-4 py-2.5 text-sm text-[#171719] outline-none focus:border-[#5b5bf6]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-company" className="block text-xs font-medium text-zinc-800">
                    Company / Agency
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Your company name"
                    className="mt-1.5 w-full border border-black/15 bg-white px-4 py-2.5 text-sm text-[#171719] outline-none focus:border-[#5b5bf6]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="company-email" className="block text-xs font-medium text-zinc-800">
                  Email address*
                </label>
                <input
                  id="company-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-1.5 w-full border border-black/15 bg-white px-4 py-2.5 text-sm text-[#171719] outline-none focus:border-[#5b5bf6]"
                />
              </div>

              {/* Multi-select Services */}
              <div className="relative">
                <label className="block text-xs font-medium text-zinc-800">
                  Services needed*
                </label>
                <button
                  type="button"
                  onClick={() => setServicesOpen((o) => !o)}
                  className="mt-1.5 flex w-full cursor-pointer items-center justify-between border border-black/15 bg-white px-4 py-2.5 text-left text-sm text-zinc-700"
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
                  Estimated budget (USD)*
                </label>
                <select
                  id="project-budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="mt-1.5 w-full border border-black/15 bg-white px-4 py-2.5 text-sm text-[#171719] outline-none focus:border-[#5b5bf6]"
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
                <label htmlFor="help-notes" className="block text-xs font-medium text-zinc-800">
                  Project details &amp; timeline*
                </label>
                <textarea
                  id="help-notes"
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Tell us about your WordPress, website, or software requirements"
                  className="mt-1.5 w-full border border-black/15 bg-white px-4 py-2.5 text-sm text-[#171719] outline-none focus:border-[#5b5bf6]"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-red-600">
                  {error}
                </p>
              )}

              <PixvarseButton type="submit" variant="dark" className="w-full">
                Prepare Project Inquiry
              </PixvarseButton>

              <p className="text-[11px] text-zinc-500">
                Or message directly via{" "}
                <a href={PIXVARSE_BRAND.contact.mailtoPrimary} className="underline hover:text-[#171719]">
                  {PIXVARSE_BRAND.contact.primaryEmail}
                </a>{" "}
                or{" "}
                <a href={PIXVARSE_BRAND.contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#171719]">
                  WhatsApp {PIXVARSE_BRAND.contact.whatsappDisplay}
                </a>.{" "}
                <Link href="/privacy-policy" className="underline">
                  Privacy Policy
                </Link>.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
