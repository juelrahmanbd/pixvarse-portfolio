"use client";

import { use, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { JOB_ROLES } from "@/data/company";
import { GrafitButton } from "@/components/ui/GrafitButton";

export default function CareerDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const job = JOB_ROLES.find((j) => j.slug === slug);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [portfolio, setPortfolio] = useState("");
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!job) notFound();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-[#171719] pt-36 pb-24 text-[#fafafa]">
      <div className="grafit-shell">
        <Link
          href="/careers"
          className="inline-flex items-center gap-2 text-xs text-zinc-400 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to all open positions</span>
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Role Breakdown */}
          <div className="space-y-12 lg:col-span-7">
            <div className="border-b border-white/10 pb-8">
              <div className="flex flex-wrap gap-3 font-mono text-xs text-[#818cf8]">
                <span>{job.type}</span>
                <span>•</span>
                <span>{job.location}</span>
                <span>•</span>
                <span>{job.salary}</span>
              </div>
              <h1 className="mt-4 text-4xl font-normal tracking-tight sm:text-5xl">
                {job.title}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-zinc-300">{job.intro}</p>
            </div>

            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest text-[#818cf8]">
                01 Your role & day-to-day
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-300">
                {job.responsibilities.map((r) => (
                  <li key={r} className="border-l border-white/15 pl-4">
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest text-[#818cf8]">
                02 Skills required
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-300">
                {job.requirements.map((r) => (
                  <li key={r} className="border-l border-white/15 pl-4">
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest text-[#818cf8]">
                03 What you get
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-300">
                {job.benefits.map((b) => (
                  <li key={b} className="border-l border-white/15 pl-4">
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest text-[#818cf8]">
                04 The recruitment process
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {job.process.map((step) => (
                  <div key={step} className="border border-white/10 bg-[#1d1d21] p-4 text-sm">
                    {step}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Simulated Local Application Form */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 border border-white/15 bg-[#1d1d21] p-7">
              <h2 className="text-xl font-normal">Apply for {job.title}</h2>
              <p className="mt-1 text-xs text-zinc-400">
                Local demonstration application form — submissions remain on-device.
              </p>

              {submitted ? (
                <div className="mt-6 border border-emerald-500/30 bg-emerald-500/10 p-5">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <CheckCircle2 className="h-5 w-5" />
                    <span className="text-sm font-medium">Simulated application received</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                    Thank you, {name}. Your local demo application for {job.title} was validated successfully (no external data sent).
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setPortfolio("");
                      setNote("");
                    }}
                    className="mt-4 cursor-pointer text-xs text-white underline underline-offset-4"
                  >
                    Submit another demo entry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="cand-name" className="block text-xs text-zinc-300">
                      Full name*
                    </label>
                    <input
                      id="cand-name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Kowalski"
                      className="mt-1.5 w-full border border-white/15 bg-[#171719] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#818cf8]"
                    />
                  </div>
                  <div>
                    <label htmlFor="cand-email" className="block text-xs text-zinc-300">
                      Email*
                    </label>
                    <input
                      id="cand-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@example.com"
                      className="mt-1.5 w-full border border-white/15 bg-[#171719] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#818cf8]"
                    />
                  </div>
                  <div>
                    <label htmlFor="cand-portfolio" className="block text-xs text-zinc-300">
                      Portfolio / LinkedIn URL
                    </label>
                    <input
                      id="cand-portfolio"
                      value={portfolio}
                      onChange={(e) => setPortfolio(e.target.value)}
                      placeholder="https://portfolio.example.com"
                      className="mt-1.5 w-full border border-white/15 bg-[#171719] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#818cf8]"
                    />
                  </div>
                  <div>
                    <label htmlFor="cand-note" className="block text-xs text-zinc-300">
                      Why Grafit?
                    </label>
                    <textarea
                      id="cand-note"
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Tell us about a launch you're proud of..."
                      className="mt-1.5 w-full border border-white/15 bg-[#171719] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#818cf8]"
                    />
                  </div>
                  <GrafitButton type="submit" variant="light" className="w-full">
                    Submit local demo application
                  </GrafitButton>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
