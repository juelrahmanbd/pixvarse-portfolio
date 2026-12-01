import { notFound } from "next/navigation";
import { SOLUTION_PAGES } from "@/data/services";
import { ServiceSolutionTemplate } from "@/components/shared/ServiceSolutionTemplate";

export function generateStaticParams() {
  return SOLUTION_PAGES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = SOLUTION_PAGES.find((s) => s.slug === slug);
  if (!item) return { title: "Solution | Grafit" };
  return { title: `${item.eyebrow} | Grafit`, description: item.subheadline };
}

export default async function SolutionDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = SOLUTION_PAGES.find((s) => s.slug === slug);
  if (!item) notFound();
  return <ServiceSolutionTemplate data={item} />;
}
