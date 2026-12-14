import { cx } from "@/lib/format";

export const stockLabel = (stock: number) => (stock === 0 ? "Sold out" : stock <= 5 ? `Only ${stock} left` : "In stock");

export function StockBadge({ stock }: { stock: number }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-bold">
      <span className={cx("size-2 rounded-full", stock === 0 ? "bg-mocha/50" : stock <= 5 ? "bg-honey" : "bg-emerald-600")} aria-hidden />
      {stockLabel(stock)}
    </span>
  );
}
