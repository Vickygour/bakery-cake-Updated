export function PageLoader({ label }: { label: string }) {
  return <div role="status" aria-label={label} className="grid gap-4 md:grid-cols-[1.4fr_1fr]"><div className="skeleton h-72" /><div className="skeleton h-72" /></div>;
}
