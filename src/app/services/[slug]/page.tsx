import { notFound } from "next/navigation";
import { SERVICE_PAGES } from "@/data/services";
import { PIXVARSE_BRAND } from "@/data/brand";
import { ServiceSolutionTemplate } from "@/components/shared/ServiceSolutionTemplate";

export function generateStaticParams() {
  return SERVICE_PAGES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = SERVICE_PAGES.find((s) => s.slug === slug);
  if (!item) return { title: "Service | Pixvarse" };
  return {
    title: `${item.headline} | Pixvarse`,
    description: item.subheadline,
    alternates: { canonical: `${PIXVARSE_BRAND.siteUrl}/services/${item.slug}` },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = SERVICE_PAGES.find((s) => s.slug === slug);
  if (!item) notFound();
  return <ServiceSolutionTemplate data={item} />;
}
