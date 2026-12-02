"use client";

import { use, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Mail } from "lucide-react";
import { JOB_ROLES } from "@/data/company";
import { PIXVARSE_BRAND } from "@/data/brand";
import { PixvarseButton } from "@/components/ui/PixvarseButton";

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

  const mailtoApply = `${PIXVARSE_BRAND.contact.mailtoPrimary}?subject=${encodeURIComponent(
    `[Pixvarse Application] ${job.title} — ${name}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nPortfolio / GitHub: ${portfolio}\n\nNotes:\n${note}`
  )}`;

  return (
    <div className="bg-[#171719] pt-36 pb-24 text-[#fafafa]">
      <div className="grafit-shell">
        <Link
          href="/careers"
          className="inline-flex items-center gap-2 text-xs text-zinc-400 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to all roles</span>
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
                01 Responsibilities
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
                02 Required skills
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
                03 Collaboration benefits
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
                04 Review steps
              </h2>
              <ol className="mt-4 space-y-2.5 font-mono text-xs text-zinc-300">
                {job.process.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right Application Card */}
          <div className="lg:col-span-5">
            <div className="border border-white/15 bg-[#1d1d21] p-7 lg:sticky lg:top-28">
              <h2 className="text-2xl font-normal">Apply for {job.title}</h2>
              <p className="mt-2 text-xs text-zinc-400">
                Send your GitHub, WordPress builds, or portfolio directly to {PIXVARSE_BRAND.contact.primaryEmail}.
              </p>

              {submitted ? (
                <div className="mt-6 border border-emerald-500/30 bg-emerald-500/10 p-5 text-sm">
                  <div className="flex items-center gap-2 font-medium text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Application Brief Ready</span>
                  </div>
                  <p className="mt-2 text-xs text-zinc-300">
                    Thank you, {name}. Click below to send your application directly to {PIXVARSE_BRAND.contact.primaryEmail}:
                  </p>
                  <a
                    href={mailtoApply}
                    className="mt-4 inline-flex items-center gap-2 bg-white px-4 py-2 text-xs font-medium text-[#171719]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Email Application Now</span>
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-xs text-zinc-300" htmlFor="app-name">Full name*</label>
                    <input
                      id="app-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 w-full border border-white/15 bg-[#171719] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#818cf8]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-zinc-300" htmlFor="app-email">Email*</label>
                    <input
                      id="app-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1.5 w-full border border-white/15 bg-[#171719] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#818cf8]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-zinc-300" htmlFor="app-portfolio">GitHub / Portfolio URL</label>
                    <input
                      id="app-portfolio"
                      type="url"
                      value={portfolio}
                      onChange={(e) => setPortfolio(e.target.value)}
                      placeholder="https://github.com/..."
                      className="mt-1.5 w-full border border-white/15 bg-[#171719] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#818cf8]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-zinc-300" htmlFor="app-note">Experience summary</label>
                    <textarea
                      id="app-note"
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      className="mt-1.5 w-full border border-white/15 bg-[#171719] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#818cf8]"
                    />
                  </div>
                  <PixvarseButton type="submit" variant="light" className="w-full">
                    Prepare Application
                  </PixvarseButton>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
