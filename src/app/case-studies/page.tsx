import type { Metadata } from "next";
import { GrafitPageRenderer } from "@/components/grafit/GrafitPageRenderer";
import { buildGrafitMetadata, corePages } from "@/lib/grafit-data";

const page = corePages["/case-studies"];
export const metadata: Metadata = buildGrafitMetadata(page);
export default function CaseStudiesPage() {
  return <GrafitPageRenderer page={page} />;
}
