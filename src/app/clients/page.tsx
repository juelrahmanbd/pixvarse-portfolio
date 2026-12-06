import type { Metadata } from "next";
import { GrafitPageRenderer } from "@/components/grafit/GrafitPageRenderer";
import { buildGrafitMetadata, corePages } from "@/lib/grafit-data";

const page = corePages["/clients"];
export const metadata: Metadata = buildGrafitMetadata(page);
export default function ClientsPage() {
  return <GrafitPageRenderer page={page} />;
}
