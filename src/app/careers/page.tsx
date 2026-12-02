import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CAREERS_VALUES, JOB_ROLES } from "@/data/company";
import { BLOG_ARTICLES } from "@/data/resources";
import { PIXVARSE_BRAND } from "@/data/brand";

export const metadata: Metadata = {
  title: "Careers & Engineering Collaborations | Pixvarse",
  description:
    "Explore WordPress, Full-Stack Next.js/Laravel, UI/UX, and Technical SEO collaborations with Pixvarse in Dhaka, Bangladesh and remotely.",
  alternates: { canonical: `${PIXVARSE_BRAND.siteUrl}/careers` },
};

export default function CareersPage() {
  return (
    <div>
      {/* Dark Careers Hero + Values */}
      <section className="bg-[#171719] pt-36 pb-24 text-[#fafafa]">
        <div className="grafit-shell">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#818cf8]">
            CAREERS AT PIXVARSE · {PIXVARSE_BRAND.location.display.toUpperCase()}
          </p>
          <h1 className="mt-4 text-4xl font-normal tracking-[-0.03em] sm:text-6xl">
            Build clean software with Pixvarse
          </h1>

          <div className="mt-14 border border-white/10 bg-[#1d1d21] p-8 sm:p-12">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">
              OUR ENGINEERING STANDARDS
            </p>
            <div className="mt-6 space-y-3">
              {CAREERS_VALUES.map((v, i) => (
                <h2
                  key={v}
                  className={`text-2xl font-normal tracking-tight sm:text-4xl ${
                    i === 0 ? "text-white" : "text-zinc-300"
                  }`}
                >
                  {v}
                </h2>
              ))}
            </div>
          </div>

          {/* Open Collaborations */}
          <div className="mt-20">
            <div className="flex items-end justify-between border-b border-white/10 pb-5">
              <h2 className="text-3xl font-normal tracking-tight sm:text-4xl">
                Open roles &amp; collaborations
              </h2>
              <span className="font-mono text-xs text-zinc-400">
                [{JOB_ROLES.length} ROLES]
              </span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {JOB_ROLES.map((job) => (
                <Link
                  key={job.slug}
                  href={`/careers/${job.slug}`}
                  className="group flex flex-col justify-between border border-white/10 bg-[#1d1d21] p-7 transition-colors hover:border-[#818cf8]"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                      <span>{job.type} · {job.location}</span>
                      <span>{job.postedAt}</span>
                    </div>
                    <h3 className="mt-4 text-2xl font-normal text-white group-hover:text-[#818cf8]">
                      {job.title}
                    </h3>
                    <p className="mt-2 font-mono text-sm text-zinc-300">{job.salary}</p>
                    <p className="mt-4 text-sm leading-relaxed text-zinc-400">{job.intro}</p>
                  </div>
                  <div className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-white">
                    <span>View role &amp; apply</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Light Insights Strip */}
      <section className="bg-[#fafafa] py-20 text-[#171719]">
        <div className="grafit-shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                INSIGHTS
              </p>
              <h2 className="mt-2 text-3xl font-normal tracking-tight">
                Engineering guides from Pixvarse
              </h2>
            </div>
            <Link href="/blog" className="text-sm font-medium underline underline-offset-4">
              See all articles →
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {BLOG_ARTICLES.slice(0, 2).map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group border border-black/10 bg-white p-7 transition-colors hover:border-black/30"
              >
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#5b5bf6]">
                  {post.tag}
                </span>
                <h3 className="mt-3 text-xl font-medium group-hover:text-[#5b5bf6]">{post.title}</h3>
                <p className="mt-2 text-sm text-zinc-600">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
