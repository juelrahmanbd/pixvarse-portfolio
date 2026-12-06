import type { Metadata } from "next";
import { GrafitPageRenderer } from "@/components/grafit/GrafitPageRenderer";
import { buildGrafitMetadata, corePages } from "@/lib/grafit-data";

const page = corePages["/saas-showcase"];
export const metadata: Metadata = buildGrafitMetadata(page);
export default function SaasShowcasePage() {
  return <GrafitPageRenderer page={page} />;
}
