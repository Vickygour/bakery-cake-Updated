export default function Loading() {
  return (
    <div className="shell pt-32" role="status" aria-label="Loading products">
      <div className="skeleton h-16 w-2/3 max-w-md" />
      <div className="mt-8 grid grid-cols-2 gap-4 pb-20 lg:grid-cols-4">{Array.from({ length: 8 }, (_, i) => <div key={i} className="skeleton aspect-[3/4]" />)}</div>
    </div>
  );
}
