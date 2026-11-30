import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PROJECTS_LIST } from "@/data/work";
import { GrafitButton } from "@/components/ui/GrafitButton";

export function generateStaticParams() {
  return PROJECTS_LIST.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = PROJECTS_LIST.find((p) => p.slug === slug);
  if (!item) return { title: "Project | Grafit" };
  return { title: `${item.name} Project | Grafit`, description: item.summary };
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
                PROJECTS / {project.name.toUpperCase()}
              </p>
              <h1 className="mt-4 text-3xl font-normal leading-tight tracking-tight sm:text-5xl">
                {project.headline}
              </h1>
            </div>
            <div className="space-y-6 lg:col-span-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  WHAT WE DELIVERED
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {project.deliverables.map((d) => (
                    <span key={d} className="border border-black/15 bg-white px-2.5 py-1 text-xs">
                      {d}
                    </span>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 border-t border-black/10 pt-4 text-sm">
                <div>
                  <div className="font-mono text-[10px] text-zinc-500">CLIENT</div>
                  <div className="mt-1 font-medium">{project.name}</div>
                </div>
                <div>
                  <div className="font-mono text-[10px] text-zinc-500">OUTCOME</div>
                  <div className="mt-1 font-medium text-[#5b5bf6]">{project.impact}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Showcase Mockup Frame */}
          <div
            className="mt-12 flex min-h-[340px] flex-col justify-between border border-black/10 p-8 text-white sm:p-12"
            style={{
              background: `radial-gradient(circle at 75% 25%, ${project.accent}55, #171719 72%)`,
            }}
          >
            <div className="flex items-center justify-between font-mono text-xs text-zinc-300">
              <span>{project.industry}</span>
              <span>{project.year}</span>
            </div>
            <div className="my-10 max-w-2xl">
              <div className="text-3xl font-normal tracking-tight sm:text-4xl">
                {project.name} Digital Platform
              </div>
              <p className="mt-3 text-base leading-relaxed text-zinc-300">{project.summary}</p>
            </div>
            <div className="flex items-center gap-6 border-t border-white/15 pt-5 text-xs text-zinc-300">
              <span>Architecture: Modular Component System</span>
              <span>•</span>
              <span>Outcome: {project.impact}</span>
            </div>
          </div>

          {/* Explore More Projects */}
          <div className="mt-20">
            <h2 className="text-2xl font-normal tracking-tight">Explore more projects</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  className="group flex flex-col justify-between border border-black/10 bg-white p-6 transition-colors hover:border-black/30"
                >
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      {item.name}
                    </span>
                    <h3 className="mt-2 text-lg font-medium leading-snug group-hover:text-[#5b5bf6]">
                      {item.headline}
                    </h3>
                  </div>
                  <div className="mt-6 flex items-center gap-2 text-xs font-medium">
                    <span>View project</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#171719] py-20 text-center text-white">
        <div className="grafit-shell">
          <p className="font-mono text-xs uppercase tracking-widest text-[#818cf8]">
            AVAILABLE FOR Q4
          </p>
          <h2 className="mt-3 text-3xl font-normal tracking-tight sm:text-5xl">
            Fast-track your launch and growth.
          </h2>
          <div className="mt-8 flex justify-center">
            <GrafitButton href="/contact" variant="light">
              Let’s talk
            </GrafitButton>
          </div>
        </div>
      </section>
    </div>
  );
}
