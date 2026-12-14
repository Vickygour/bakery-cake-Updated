"use client";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { CalendarPlus, Gift, Trash2 } from "lucide-react";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageLoader } from "@/components/ui/PageLoader";
import { countdown, DAYS_IN_MONTH, daysUntil, nextKey } from "@/lib/birthdays";
import { cx, longDate, MONTHS } from "@/lib/format";
import { buildIcs, downloadIcs } from "@/lib/ics";
import { useBirthdays, useGift, type Birthday } from "@/store/birthdays";
import { useUI } from "@/store/ui";

const RELATIONS = ["Child", "Partner", "Parent", "Sibling", "Friend", "Colleague", "Other"];

export function BirthdaysView() {
  const ready = useUI((s) => s.hydrated);
  const list = useBirthdays((s) => s.list);
  const router = useRouter();
  const [form, setForm] = useState({ name: "", relation: "Friend", month: 1, day: 1, note: "" });
  const [error, setError] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (form.name.trim().length < 2) return setError("Enter their name.");
    if (form.day > DAYS_IN_MONTH[form.month - 1]!) return setError("That month doesn't have that many days.");
    useBirthdays.getState().add({ ...form, name: form.name.trim(), note: form.note.trim() });
    useUI.getState().notify(`Saved ${form.name.trim()}'s birthday`);
    setForm((f) => ({ ...f, name: "", note: "" }));
    setError("");
  };

  const remind = (b: Birthday) => {
    const key = nextKey(b.month, b.day);
    downloadIcs(`${b.name.replace(/[^\p{L}\p{N}]+/gu, "-")}-birthday.ics`, buildIcs({
      uid: b.id, title: `${b.name}'s birthday`, date: key, yearly: true, alarm: "-P3D",
      description: `Order a cake from Jindel Bakers at least 2 days ahead.${b.note ? ` Note: ${b.note}` : ""}`,
    }));
  };
  const plan = (b: Birthday) => { useGift.getState().set(b.id); router.push("/shop"); };

  const now = new Date();
  const rows = list.map((b) => ({ b, days: daysUntil(b.month, b.day, now) })).sort((a, z) => a.days - z.days);
  const select = "field !mt-0 !py-2.5";

  return (
    <div className="shell pb-16 pt-32">
      <p className="eyebrow">Birthday reminders</p>
      <h1 className="title mb-3 mt-3">Never miss a birthday</h1>
      <p className="mb-10 max-w-xl text-mocha">Save the people you celebrate. We count down the days, add a yearly reminder to your calendar, and carry them into checkout so their cake is scheduled for the right morning.</p>
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.4fr]">
        <form onSubmit={submit} noValidate className="space-y-4 rounded-[2rem] bg-milk p-6 shadow-soft">
          <h2 className="text-2xl">Add a birthday</h2>
          <div>
            <label htmlFor="bd-name" className="text-sm font-bold">Name</label>
            <input id="bd-name" className="field" value={form.name} maxLength={40} aria-invalid={Boolean(error)} aria-describedby={error ? "bd-error" : undefined} onChange={(e) => { setForm({ ...form, name: e.target.value }); setError(""); }} autoComplete="off" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label htmlFor="bd-month" className="text-sm font-bold">Month</label>
              <select id="bd-month" className={cx(select, "mt-1.5")} value={form.month} onChange={(e) => { const month = Number(e.target.value); setForm({ ...form, month, day: Math.min(form.day, DAYS_IN_MONTH[month - 1]!) }); }}>{MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}</select></div>
            <div><label htmlFor="bd-day" className="text-sm font-bold">Day</label>
              <select id="bd-day" className={cx(select, "mt-1.5")} value={form.day} onChange={(e) => setForm({ ...form, day: Number(e.target.value) })}>{Array.from({ length: DAYS_IN_MONTH[form.month - 1]! }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}</select></div>
          </div>
          <div><label htmlFor="bd-rel" className="text-sm font-bold">Who are they?</label>
            <select id="bd-rel" className={cx(select, "mt-1.5")} value={form.relation} onChange={(e) => setForm({ ...form, relation: e.target.value })}>{RELATIONS.map((r) => <option key={r}>{r}</option>)}</select></div>
          <div><label htmlFor="bd-note" className="text-sm font-bold">Gift idea <span className="font-normal text-mocha">(optional)</span></label>
            <input id="bd-note" className="field" value={form.note} maxLength={80} placeholder="Loves mango and chocolate" onChange={(e) => setForm({ ...form, note: e.target.value })} /></div>
          {error && <p id="bd-error" role="alert" className="text-sm font-semibold text-berry">{error}</p>}
          <button type="submit" className="btn-primary w-full">Save birthday</button>
        </form>

        <div>
          {!ready ? <PageLoader label="Loading birthdays" /> : rows.length === 0 ? (
            <EmptyState title="No birthdays yet" text="Add someone on the left and we'll start the countdown." image="/products/number-candles.webp"><span /></EmptyState>
          ) : (
            <ul className="space-y-3" aria-label="Saved birthdays">
              {rows.map(({ b, days }) => (
                <li key={b.id} data-testid="birthday" className={cx("rounded-3xl p-5 shadow-soft", days <= 7 ? "bg-blush" : "bg-milk")}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-2xl leading-tight">{b.name}</h3>
                      <p className="text-sm text-mocha">{b.relation} · {b.day} {MONTHS[b.month - 1]}{b.note && ` · ${b.note}`}</p>
                      <p className="mt-1 text-xs text-mocha">Next: {longDate(nextKey(b.month, b.day, now))}</p>
                    </div>
                    <p className="rounded-full bg-cocoa px-4 py-1.5 text-sm font-bold text-cream" data-testid="countdown">{countdown(days)}</p>
                  </div>
                  {days <= 2 && <p className="mt-3 text-sm font-semibold text-berry">Midnight and tiered cakes need 1–2 days&apos; notice, so order now.</p>}
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button type="button" className="btn-primary !min-h-11" onClick={() => plan(b)}><Gift className="size-4" aria-hidden />Plan a gift</button>
                    <button type="button" className="btn-ghost !min-h-11" onClick={() => remind(b)}><CalendarPlus className="size-4" aria-hidden />Add to calendar</button>
                    <button type="button" className="btn !min-h-11 text-berry" aria-label={`Remove ${b.name}`} onClick={() => { if (window.confirm(`Remove ${b.name}?`)) useBirthdays.getState().remove(b.id); }}><Trash2 className="size-4" aria-hidden />Remove</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
