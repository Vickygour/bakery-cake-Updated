"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { CalendarPlus, CheckCircle2, MessageCircle, Sparkles } from "lucide-react";
import { GiftBanner } from "@/components/birthdays/GiftBanner";
import { Totals, useCartDetail } from "@/components/cart/CartLines";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageLoader } from "@/components/ui/PageLoader";
import { LOYALTY, MAX_SCHEDULE_DAYS, MIDNIGHT_FEE, MIDNIGHT_MIN_DAYS, SLOT_LIST } from "@/lib/config";
import { nextOccurrence } from "@/lib/birthdays";
import { longDate, money } from "@/lib/format";
import { buildIcs, downloadIcs } from "@/lib/ics";
import { maxRedeemable, newOrderId, pointsForOrder } from "@/lib/loyalty";
import { localDate, normalisePhone, validate, type Errors } from "@/lib/validate";
import { orderMessage, whatsappUrl, type Customer } from "@/lib/whatsapp";
import { useBirthdays, useGift } from "@/store/birthdays";
import { useCart } from "@/store/cart";
import { useLoyalty, useLoyaltyStore } from "@/store/loyalty";
import { useUI } from "@/store/ui";

const EMPTY: Customer = { name: "", phone: "", address: "", pincode: "", date: "", slot: "", payment: "UPI on confirmation", notes: "", gift: "", recipient: "", recipientPhone: "", card: "", surprise: "" };
interface Sent { url: string; orderId: string; parts: { label: string; points: number }[]; form: Customer }
interface Done { orderId: string; net: number; form: Customer }

export function CheckoutView() {
  const ready = useUI((s) => s.hydrated);
  const cart = useCartDetail();
  const loyalty = useLoyalty();
  const giftId = useGift((s) => s.birthdayId);
  const person = useBirthdays((s) => s.list.find((b) => b.id === giftId));
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<Sent | null>(null);
  const [done, setDone] = useState<Done | null>(null);
  const [usePoints, setUsePoints] = useState(false);
  const [tooSoon, setTooSoon] = useState(false);
  const prefilled = useRef("");

  const lead = Math.max(0, ...cart.items.map((l) => Math.max(l.product.leadDays ?? 0, l.note?.startsWith("Custom") ? 1 : 0)));
  const now = ready ? new Date() : null;
  const regular = SLOT_LIST.filter((s) => !s.midnight);
  // Same-day slots need two hours' notice; after the last one, start from tomorrow.
  const tooLate = now ? now.getHours() + 2 >= regular[regular.length - 1]!.end : false;
  const minDate = now ? localDate(Math.max(lead, tooLate ? 1 : 0), now) : "";
  const maxDate = now ? localDate(MAX_SCHEDULE_DAYS, now) : "";
  const today = now ? localDate(0, now) : "";
  const midnightOk = Boolean(now) && form.date >= localDate(MIDNIGHT_MIN_DAYS, now!);
  const slots = SLOT_LIST.filter((s) => (s.midnight ? midnightOk : !now || form.date !== today || s.end > now.getHours() + 2));
  const slot = SLOT_LIST.find((s) => s.label === form.slot);

  // Pre-fill from the birthday the shopper chose to plan a gift for.
  useEffect(() => {
    if (!ready || !person || prefilled.current === person.id) return;
    prefilled.current = person.id;
    const key = localDate(0, nextOccurrence(person.month, person.day));
    const ok = key >= minDate && key <= maxDate;
    setForm((f) => ({ ...f, gift: "yes", recipient: person.name, date: ok ? key : f.date, slot: ok ? "" : f.slot }));
    setTooSoon(!ok);
  }, [ready, person, minDate, maxDate]);

  const redeem = usePoints ? maxRedeemable(loyalty.balance, cart.subtotal) : 0;
  const canRedeem = maxRedeemable(loyalty.balance, cart.subtotal) > 0;
  const extras = [...(slot?.midnight ? [{ label: "Midnight surprise", amount: MIDNIGHT_FEE }] : []), ...(redeem > 0 ? [{ label: `Utsav Points (${redeem})`, amount: -redeem }] : [])];
  const total = cart.total + extras.reduce((s, x) => s + x.amount, 0);
  const giftName = form.gift === "yes" && person ? person.name : undefined;
  const earnParts = (orderId: string) => pointsForOrder({ orderId, subtotal: cart.subtotal, redeem, tier: loyalty.tier, first: loyalty.entries.length === 0, giftName });
  const preview = earnParts("—").reduce((s, p) => s + Math.max(0, p.points), 0);

  const change = (key: keyof Customer, value: string) => {
    setForm((f) => ({ ...f, [key]: value, ...(key === "date" ? { slot: "" } : {}) }));
    setErrors((e) => ({ ...e, [key]: undefined }));
    setSent(null);
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(form, minDate, maxDate);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return document.getElementById(`co-${first}`)?.focus();
    const orderId = newOrderId();
    const clean = { ...form, phone: normalisePhone(form.phone), recipientPhone: form.recipientPhone.trim() ? normalisePhone(form.recipientPhone) : "" };
    const text = orderMessage(clean, cart.items, { orderId, subtotal: cart.subtotal, delivery: cart.delivery, total, extras, whenLabel: `${longDate(form.date)}, ${form.slot}` });
    const url = whatsappUrl(text);
    setSent({ url, orderId, parts: earnParts(orderId), form: clean });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const confirm = () => {
    if (!sent) return;
    useLoyaltyStore.getState().record(sent.orderId, sent.parts);
    useCart.getState().clear();
    useGift.getState().set(null);
    setDone({ orderId: sent.orderId, net: sent.parts.reduce((s, p) => s + p.points, 0), form: sent.form });
    window.scrollTo(0, 0);
  };

  const calendar = (f: Customer, orderId: string) => {
    const s = SLOT_LIST.find((x) => x.label === f.slot);
    if (!s) return;
    downloadIcs(`meetha-utsav-${orderId}.ics`, buildIcs({
      uid: orderId, title: f.gift === "yes" ? `Cake delivery for ${f.recipient}` : "Jindel Bakers delivery", date: f.date, start: s.start, end: s.end, alarm: "-P1D",
      description: `Order ${orderId}. ${f.address} – ${f.pincode}. We'll confirm the slot on WhatsApp.`,
    }));
  };

  const field = (key: keyof Customer, label: ReactNode, control: (p: { id: string; className: string; value: string; "aria-invalid": boolean; "aria-describedby"?: string; onChange: (e: { target: { value: string } }) => void }) => ReactNode, wide?: boolean) => (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={`co-${key}`} className="text-sm font-bold">{label}</label>
      {control({ id: `co-${key}`, className: "field", value: form[key], "aria-invalid": Boolean(errors[key]), "aria-describedby": errors[key] ? `co-${key}-error` : undefined, onChange: (e) => change(key, e.target.value) })}
      {errors[key] && <p id={`co-${key}-error`} role="alert" className="mt-1 text-sm font-semibold text-berry">{errors[key]}</p>}
    </div>
  );
  const gift = form.gift === "yes";
  const quick = now ? [
    { label: "Tomorrow", key: localDate(1, now) },
    { label: "This Saturday", key: localDate(((6 - now.getDay() + 7) % 7) || 7, now) },
    { label: "This Sunday", key: localDate(((7 - now.getDay()) % 7) || 7, now) },
    { label: "In a week", key: localDate(7, now) },
  ] : [];

  let body: ReactNode;
  if (!ready) body = <PageLoader label="Loading checkout" />;
  else if (done) body = (
    <div className="mx-auto max-w-lg rounded-[2rem] bg-milk p-8 text-center shadow-soft" data-testid="thanks">
      <CheckCircle2 className="mx-auto size-12 text-emerald-700" aria-hidden />
      <h2 className="mt-3 text-4xl">Thank you!</h2>
      <p className="mt-2 text-mocha">We&apos;ll confirm order {done.orderId} and payment in your WhatsApp chat.</p>
      <p className="mt-4 rounded-2xl bg-butter/60 p-3 font-semibold" data-testid="points-summary">{done.net >= 0 ? "+" : "−"}{Math.abs(done.net)} Utsav Points · balance {loyalty.balance}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button type="button" className="btn-ghost" onClick={() => calendar(done.form, done.orderId)}><CalendarPlus className="size-4" aria-hidden />Add delivery to calendar</button>
        <Link href="/rewards" className="btn-primary">See my points</Link>
      </div>
    </div>
  );
  else if (cart.items.length === 0) body = <EmptyState title="Nothing to check out" text="Add a few treats to your cart first." />;
  else body = (
    <>
      <GiftBanner />
      <div className="grid items-start gap-8 lg:grid-cols-[1.5fr_1fr]">
        <form onSubmit={submit} noValidate className="grid gap-5 rounded-[2rem] bg-milk p-6 shadow-soft sm:grid-cols-2 sm:p-8">
          <h2 className="text-2xl sm:col-span-2">Your details</h2>
          {field("name", "Your full name", (p) => <input {...p} autoComplete="name" />)}
          {field("phone", "Your mobile number", (p) => <input {...p} type="tel" inputMode="tel" autoComplete="tel" />)}

          <label className="flex items-start gap-3 rounded-2xl bg-blush/50 p-4 sm:col-span-2">
            <input id="co-gift" type="checkbox" className="mt-1 size-5 accent-[#b92d59]" checked={gift} onChange={(e) => change("gift", e.target.checked ? "yes" : "")} />
            <span><span className="block font-bold">This is a gift for someone else</span><span className="text-sm text-mocha">Deliver to them, add a card message and keep it a surprise.</span></span>
          </label>
          {gift && <>
            {field("recipient", "Recipient's name", (p) => <input {...p} autoComplete="off" />)}
            {field("recipientPhone", <>Recipient&apos;s mobile <span className="font-normal text-mocha">(optional)</span></>, (p) => <input {...p} type="tel" inputMode="tel" />)}
            {field("card", <>Card message <span className="font-normal text-mocha">(optional)</span></>, (p) => <textarea {...p} rows={2} maxLength={200} placeholder="Happy birthday! Love, Asha" />, true)}
            <label className="flex items-center gap-3 sm:col-span-2"><input type="checkbox" className="size-5 accent-[#b92d59]" checked={form.surprise === "yes"} onChange={(e) => change("surprise", e.target.checked ? "yes" : "")} id="co-surprise" /><span className="text-sm font-semibold">Keep it a surprise: don&apos;t call the recipient, call me instead</span></label>
          </>}

          <h2 className="mt-2 text-2xl sm:col-span-2">Schedule delivery</h2>
          {field("address", gift ? "Recipient's delivery address" : "Delivery address", (p) => <textarea {...p} rows={3} autoComplete="street-address" />, true)}
          {field("pincode", "PIN code", (p) => <input {...p} inputMode="numeric" maxLength={6} autoComplete="postal-code" />)}
          {field("date", "Delivery date", (p) => <input {...p} type="date" min={minDate} max={maxDate} />)}
          <div className="flex flex-wrap items-center gap-2 sm:col-span-2" role="group" aria-label="Quick date picks">
            {quick.map((q) => <button key={q.label} type="button" className="chip" disabled={q.key < minDate} aria-pressed={form.date === q.key} onClick={() => change("date", q.key)}>{q.label}</button>)}
          </div>
          {tooSoon && person && <p className="rounded-2xl bg-butter/60 p-3 text-sm font-semibold sm:col-span-2">{person.name}&apos;s birthday is too soon for this cart. Choose the nearest date you can.</p>}
          {field("slot", "Time slot", (p) => <select {...p}><option value="">Select a slot</option>{slots.map((s) => <option key={s.label} value={s.label}>{s.label}{s.midnight ? ` (+${money(MIDNIGHT_FEE)})` : ""}</option>)}</select>)}
          {field("payment", "Payment preference", (p) => <select {...p}><option>UPI on confirmation</option><option>Cash on delivery</option></select>)}
          {!midnightOk && <p className="text-xs text-mocha sm:col-span-2">Midnight surprise delivery opens for dates at least {MIDNIGHT_MIN_DAYS} days away.</p>}
          {field("notes", "Notes (candle number, landmark…)", (p) => <textarea {...p} rows={2} maxLength={300} />, true)}
          {lead > 0 && <p className="rounded-2xl bg-butter/50 p-3 text-sm sm:col-span-2">Your cart has a made-to-order item, so the earliest date is {lead} day ahead.</p>}

          <section aria-label="Utsav Points" className="rounded-2xl border border-cocoa/10 p-4 sm:col-span-2">
            <p className="flex items-center gap-2 font-bold"><Sparkles className="size-4 text-berry" aria-hidden />Utsav Points · you have {loyalty.balance}</p>
            {canRedeem
              ? <label className="mt-2 flex items-center gap-3 text-sm"><input id="co-points" type="checkbox" className="size-5 accent-[#b92d59]" checked={usePoints} onChange={(e) => setUsePoints(e.target.checked)} />Use {maxRedeemable(loyalty.balance, cart.subtotal)} points to save {money(maxRedeemable(loyalty.balance, cart.subtotal))}</label>
              : <p className="mt-1 text-sm text-mocha">Redeem from {LOYALTY.minRedeem} points, on carts big enough to use them.</p>}
            <p className="mt-2 text-sm" data-testid="earn-preview">You&apos;ll earn {preview} points with this order.</p>
          </section>

          <button type="submit" className="btn-primary !min-h-14 sm:col-span-2"><MessageCircle className="size-5" aria-hidden />Send order on WhatsApp · {money(total)}</button>
          <p className="text-xs text-mocha sm:col-span-2">Nothing is charged here. Your order and slot are final once you press send in WhatsApp and we confirm.</p>
          {sent && (
            <div role="status" className="rounded-3xl bg-mint p-5 sm:col-span-2" data-testid="order-ready">
              <p className="flex items-center gap-2 font-display text-xl"><CheckCircle2 aria-hidden />Your order message is ready</p>
              <p className="mt-1 text-sm">Press send in WhatsApp. If it didn&apos;t open, use the link below. Points are added when you confirm.</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={sent.url} target="_blank" rel="noopener noreferrer" className="btn-ghost">Open WhatsApp</a>
                <button type="button" className="btn-primary" onClick={confirm}>I&apos;ve sent it, clear my cart</button>
              </div>
            </div>
          )}
        </form>
        <aside aria-label="Order summary" className="rounded-[2rem] bg-milk p-6 shadow-soft lg:sticky lg:top-28">
          <h2 className="text-2xl">Your order</h2>
          <ul className="my-4 space-y-3 text-sm">{cart.items.map((l) => <li key={l.key} className="flex justify-between gap-3"><span>{l.product.name} <span className="text-mocha">({l.variant.label}) × {l.quantity}</span>{l.note && <span className="block break-words text-xs text-berry">{l.note}</span>}</span><span className="font-bold">{money(l.total)}</span></li>)}</ul>
          {form.date && slot && <p className="mb-4 rounded-2xl bg-cream p-3 text-sm" data-testid="when"><span className="block text-xs font-bold uppercase tracking-wider text-berry">Scheduled for</span>{longDate(form.date)}<br />{slot.label}</p>}
          <Totals {...cart} total={total} extras={extras} />
          <Link href="/cart" className="mt-3 inline-block py-2 text-sm font-bold underline">Edit cart</Link>
        </aside>
      </div>
    </>
  );
  return <div className="shell pb-16 pt-32"><h1 className="title mb-8">Checkout</h1>{body}</div>;
}
