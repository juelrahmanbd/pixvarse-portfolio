import type { Metadata } from "next";
import { GrafitPageRenderer } from "@/components/grafit/GrafitPageRenderer";
import { buildGrafitMetadata, corePages } from "@/lib/grafit-data";

const page = corePages["/careers"];
export const metadata: Metadata = buildGrafitMetadata(page);
export default function CareersPage() {
  return <GrafitPageRenderer page={page} />;
}
