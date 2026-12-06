import type { Metadata } from "next";
import { GrafitPageRenderer } from "@/components/grafit/GrafitPageRenderer";
import { buildGrafitMetadata, corePages } from "@/lib/grafit-data";

const page = corePages["/partners"];
export const metadata: Metadata = buildGrafitMetadata(page);
export default function PartnersPage() {
  return <GrafitPageRenderer page={page} />;
}
