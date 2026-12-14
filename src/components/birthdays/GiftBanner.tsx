"use client";
import { Gift, X } from "lucide-react";
import { countdown, daysUntil } from "@/lib/birthdays";
import { MONTHS } from "@/lib/format";
import { useBirthdays, useGift } from "@/store/birthdays";
import { useUI } from "@/store/ui";

/** Reminds the shopper which saved birthday they're buying for. */
export function GiftBanner() {
  const ready = useUI((s) => s.hydrated);
  const id = useGift((s) => s.birthdayId);
  const person = useBirthdays((s) => s.list.find((b) => b.id === id));
  if (!ready || !person) return null;
  return (
    <div className="mb-6 flex flex-wrap items-center gap-3 rounded-3xl bg-butter/60 px-5 py-3 text-sm font-semibold" data-testid="gift-banner">
      <Gift className="size-5 text-berry" aria-hidden />
      <p className="flex-1">Gift for {person.name} · {person.day} {MONTHS[person.month - 1]} · {countdown(daysUntil(person.month, person.day)).toLowerCase()}</p>
      <button type="button" onClick={() => useGift.getState().set(null)} className="flex min-h-11 items-center gap-1 font-bold text-berry"><X className="size-4" aria-hidden />Clear</button>
    </div>
  );
}
