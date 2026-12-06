import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GrafitPageRenderer } from "@/components/grafit/GrafitPageRenderer";
import { buildGrafitMetadata, blogCategoryPages } from "@/lib/grafit-data";

export function generateStaticParams() {
  return Object.keys(blogCategoryPages).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = blogCategoryPages[slug];
  if (!page) return {};
  return buildGrafitMetadata(page);
}

export default async function BlogCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = blogCategoryPages[slug];
  if (!page) notFound();
  return <GrafitPageRenderer page={page} />;
}
