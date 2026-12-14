"use client";
import { EmptyState } from "@/components/ui/EmptyState";
export default function Error({ reset }: { reset: () => void }) {
  return <div className="shell pb-16 pt-32"><EmptyState title="Something wobbled" text="That didn't load properly."><button type="button" className="btn-primary" onClick={reset}>Try again</button></EmptyState></div>;
}
