import type { Metadata } from "next";
import { Suspense } from "react";
import { CakeStudio } from "@/components/cake/CakeStudio";

export const metadata: Metadata = { title: "Design your cake in 3D", description: "Choose flavour, frosting, size and message, and preview your personalised birthday cake in 3D.", alternates: { canonical: "/custom-cake" } };

export default function Page() {
  return (
    <div className="shell pb-16 pt-32">
      <p className="eyebrow">The cake studio</p>
      <h1 className="title mb-8 mt-3">Design their cake</h1>
      <Suspense fallback={<div className="skeleton h-[32rem]" role="status" aria-label="Loading cake studio" />}><CakeStudio /></Suspense>
    </div>
  );
}
