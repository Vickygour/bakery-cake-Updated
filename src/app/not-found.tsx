import { EmptyState } from "@/components/ui/EmptyState";
export default function NotFound() {
  return <div className="shell pb-16 pt-32"><h1 className="sr-only">Page not found</h1><EmptyState title="This slice is gone" text="We couldn't find that page." image="/products/chocolate-fudge-pastry.webp" /></div>;
}
