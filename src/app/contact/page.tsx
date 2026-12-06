import type { Metadata } from "next";
import { GrafitPageRenderer } from "@/components/grafit/GrafitPageRenderer";
import { buildGrafitMetadata, corePages } from "@/lib/grafit-data";

const page = corePages["/contact"];
export const metadata: Metadata = buildGrafitMetadata(page);
export default function ContactPage() {
  return <GrafitPageRenderer page={page} />;
}
