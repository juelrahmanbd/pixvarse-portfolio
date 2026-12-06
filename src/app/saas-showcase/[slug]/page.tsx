import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GrafitPageRenderer } from "@/components/grafit/GrafitPageRenderer";
import { buildGrafitMetadata, saasShowcasePages } from "@/lib/grafit-data";

export function generateStaticParams() {
  return Object.keys(saasShowcasePages).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = saasShowcasePages[slug];
  if (!page) return {};
  return buildGrafitMetadata(page);
}

export default async function SaasShowcaseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = saasShowcasePages[slug];
  if (!page) notFound();
  return <GrafitPageRenderer page={page} />;
}
