import type { Metadata } from "next";
import { GrafitPageRenderer } from "@/components/grafit/GrafitPageRenderer";
import { buildGrafitMetadata, corePages } from "@/lib/grafit-data";

const page = corePages["/gdpr"];
export const metadata: Metadata = buildGrafitMetadata(page);
export default function GdprPage() {
  return <GrafitPageRenderer page={page} />;
}
