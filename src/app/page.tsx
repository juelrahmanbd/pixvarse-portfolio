import type { Metadata } from "next";
import { GrafitPageRenderer } from "@/components/grafit/GrafitPageRenderer";
import { FounderProfileSection } from "@/components/brand/FounderProfileSection";
import { buildGrafitMetadata, corePages } from "@/lib/grafit-data";

const page = corePages["/"];

export const metadata: Metadata = {
  ...buildGrafitMetadata(page),
  title: { absolute: page.title },
};

export default function HomePage() {
  return (
    <>
      <GrafitPageRenderer page={page} />
      <FounderProfileSection variant="dark" compact />
    </>
  );
}
