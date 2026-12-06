import type { Metadata } from "next";
import { GrafitPageRenderer } from "@/components/grafit/GrafitPageRenderer";
import { FounderProfileSection } from "@/components/brand/FounderProfileSection";
import { buildGrafitMetadata, corePages } from "@/lib/grafit-data";

const page = corePages["/manifesto"];
export const metadata: Metadata = buildGrafitMetadata(page);
export default function ManifestoPage() {
  return (
    <>
      <GrafitPageRenderer page={page} />
      <FounderProfileSection variant="dark" />
    </>
  );
}
