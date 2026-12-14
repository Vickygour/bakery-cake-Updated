import { MAX_SCHEDULE_DAYS } from "./config";
import type { Customer } from "./whatsapp";

export type Errors = Partial<Record<keyof Customer, string>>;

export const normalisePhone = (v: string) => v.replace(/[\s()-]/g, "").replace(/^(\+91|91(?=\d{10}$)|0(?=\d{10}$))/, "");
const validPhone = (v: string) => /^[6-9]\d{9}$/.test(normalisePhone(v));

export function validate(c: Customer, minDate: string, maxDate = "9999-12-31"): Errors {
  const e: Errors = {};
  if (c.name.trim().length < 2) e.name = "Enter your full name.";
  if (!validPhone(c.phone)) e.phone = "Enter a 10-digit Indian mobile number.";
  if (c.address.trim().length < 10) e.address = "Enter a complete delivery address.";
  if (!/^[1-9]\d{5}$/.test(c.pincode.trim())) e.pincode = "Enter a 6-digit PIN code.";
  if (!c.date) e.date = "Choose a delivery date.";
  else if (c.date < minDate) e.date = "That date is too soon for this order.";
  else if (c.date > maxDate) e.date = `We schedule up to ${MAX_SCHEDULE_DAYS} days ahead.`;
  if (!c.slot) e.slot = "Choose a time slot.";
  if (c.gift === "yes") {
    if (c.recipient.trim().length < 2) e.recipient = "Enter the recipient's name.";
    if (c.recipientPhone.trim() && !validPhone(c.recipientPhone)) e.recipientPhone = "Enter a valid 10-digit mobile number, or leave it blank.";
  }
  return e;
}

/** YYYY-MM-DD in the visitor's own time zone. */
export function localDate(daysAhead = 0, from = new Date()) {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + daysAhead);
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
}
