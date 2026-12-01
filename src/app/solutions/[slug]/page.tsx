import { notFound } from "next/navigation";
import { SOLUTION_PAGES } from "@/data/services";
import { PIXVARSE_BRAND } from "@/data/brand";
import { ServiceSolutionTemplate } from "@/components/shared/ServiceSolutionTemplate";

export function generateStaticParams() {
  return SOLUTION_PAGES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = SOLUTION_PAGES.find((s) => s.slug === slug);
  if (!item) return { title: "Solution | Pixvarse" };
  return {
    title: `${item.headline} | Pixvarse`,
    description: item.subheadline,
    alternates: { canonical: `${PIXVARSE_BRAND.siteUrl}/solutions/${item.slug}` },
  };
}

export default async function SolutionDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = SOLUTION_PAGES.find((s) => s.slug === slug);
  if (!item) notFound();
  return <ServiceSolutionTemplate data={item} />;
}
