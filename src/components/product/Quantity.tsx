import { Minus, Plus } from "lucide-react";

export function Quantity({ value, onChange, max, label, min = 1 }: { value: number; onChange: (n: number) => void; max: number; label: string; min?: number }) {
  const b = "grid size-11 place-items-center rounded-full hover:bg-blush disabled:opacity-30";
  return (
    <div role="group" aria-label={`Quantity of ${label}`} className="inline-flex items-center rounded-full border border-cocoa/15 bg-milk">
      <button type="button" className={b} disabled={value <= min} onClick={() => onChange(value - 1)} aria-label={`Decrease quantity of ${label}`}><Minus className="size-4" aria-hidden /></button>
      <output className="w-8 text-center font-bold" aria-live="polite">{value}</output>
      <button type="button" className={b} disabled={value >= max} onClick={() => onChange(value + 1)} aria-label={`Increase quantity of ${label}`}><Plus className="size-4" aria-hidden /></button>
    </div>
  );
}
