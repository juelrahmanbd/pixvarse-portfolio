import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PROJECTS_LIST } from "@/data/work";
import { PIXVARSE_BRAND } from "@/data/brand";
import { PixvarseButton } from "@/components/ui/PixvarseButton";

export function generateStaticParams() {
  return PROJECTS_LIST.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = PROJECTS_LIST.find((p) => p.slug === slug);
  if (!item) return { title: "Project Showcase | Pixvarse" };
  return {
    title: `${item.name} — Architecture Specimen | Pixvarse`,
    description: item.summary,
    alternates: { canonical: `${PIXVARSE_BRAND.siteUrl}/projects/${item.slug}` },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS_LIST.find((p) => p.slug === slug);
  if (!project) notFound();

  const related = PROJECTS_LIST.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <div>
      <section className="bg-[#fafafa] pt-36 pb-20 text-[#171719]">
        <div className="grafit-shell">
          <div className="grid grid-cols-1 gap-10 border-b border-black/10 pb-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                DEMO SHOWCASE / {project.category.toUpperCase()}
              </p>
              <h1 className="mt-4 text-3xl font-normal leading-tight tracking-tight sm:text-5xl">
                {project.name}
              </h1>
            </div>
            <div className="space-y-6 lg:col-span-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  TECHNOLOGIES &amp; SCOPE
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {project.services.map((d) => (
                    <span key={d} className="border border-black/15 bg-white px-2.5 py-1 text-xs">
                      {d}
                    </span>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 border-t border-black/10 pt-4 text-sm">
                <div>
                  <div className="font-mono text-[10px] text-zinc-500">CATEGORY</div>
                  <div className="mt-1 font-medium">{project.category}</div>
                </div>
                <div>
                  <div className="font-mono text-[10px] text-zinc-500">TYPE</div>
                  <div className="mt-1 font-medium text-[#5b5bf6]">{project.resultMetric}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Showcase Mockup Frame */}
          <div className="mt-12 flex min-h-[320px] flex-col justify-between border border-black/10 bg-[radial-gradient(circle_at_75%_25%,rgba(91,91,246,0.32),#171719_72%)] p-8 text-white sm:p-12">
            <div className="flex items-center justify-between font-mono text-xs text-zinc-300">
              <span>{project.category} Architecture</span>
              <span>PIXVARSE SPECIMEN</span>
            </div>
            <div className="my-10 max-w-2xl">
              <div className="text-3xl font-normal tracking-tight sm:text-4xl">
                {project.name}
              </div>
              <p className="mt-3 text-base leading-relaxed text-zinc-300">{project.summary}</p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-xs text-zinc-300">
              <span>Stack: {project.services.join(" · ")}</span>
              {project.featuredCaseStudy && (
                <Link href={project.featuredCaseStudy} className="font-medium text-white underline underline-offset-4">
                  View full architecture writeup →
                </Link>
              )}
            </div>
          </div>

          {/* Explore More Showcases */}
          <div className="mt-20">
            <h2 className="text-2xl font-normal tracking-tight">Explore more specimens</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  className="group flex flex-col justify-between border border-black/10 bg-white p-6 transition-colors hover:border-black/30"
                >
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      {item.category}
                    </span>
                    <h3 className="mt-2 text-lg font-medium leading-snug group-hover:text-[#5b5bf6]">
                      {item.name}
                    </h3>
                  </div>
                  <div className="mt-6 flex items-center gap-2 text-xs font-medium">
                    <span>Inspect specimen</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-16 border-t border-black/10 pt-12 text-center">
            <PixvarseButton href="/contact" variant="dark">
              Build a similar platform
            </PixvarseButton>
          </div>
        </div>
      </section>
    </div>
  );
}
