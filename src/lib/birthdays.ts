import { toKey } from "./format";

const leap = (y: number) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
export const DAYS_IN_MONTH = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31] as const;

/** Next date (today included) on which month/day falls. 29 Feb is celebrated on 28 Feb in non-leap years. */
export function nextOccurrence(month: number, day: number, from = new Date()) {
  const today = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const make = (y: number) => (month === 2 && day === 29 && !leap(y) ? new Date(y, 1, 28) : new Date(y, month - 1, day));
  const d = make(today.getFullYear());
  return d < today ? make(today.getFullYear() + 1) : d;
}
export const daysUntil = (month: number, day: number, from = new Date()) => {
  const today = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  return Math.round((nextOccurrence(month, day, from).getTime() - today.getTime()) / 86_400_000);
};
export const nextKey = (month: number, day: number, from = new Date()) => toKey(nextOccurrence(month, day, from));
export const countdown = (days: number) => (days === 0 ? "Today" : days === 1 ? "Tomorrow" : `In ${days} days`);
