/** Minimal iCalendar (.ics) builder so reminders work in Google, Apple and Outlook calendars. */
const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/[,;]/g, (m) => `\\${m}`).replace(/\n/g, "\\n");
const compact = (key: string) => key.replace(/-/g, "");
const hhmm = (h: number) => `${String(Math.floor(h)).padStart(2, "0")}${String(Math.round((h % 1) * 60)).padStart(2, "0")}00`;
const nextDay = (key: string) => { const d = new Date(`${key}T00:00:00`); d.setDate(d.getDate() + 1); return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join(""); };

export interface IcsEvent { uid: string; title: string; description: string; date: string; start?: number; end?: number; yearly?: boolean; alarm: string }

export function buildIcs(e: IcsEvent) {
  const when = e.start === undefined || e.end === undefined
    ? [`DTSTART;VALUE=DATE:${compact(e.date)}`, `DTEND;VALUE=DATE:${nextDay(e.date)}`]
    : [`DTSTART:${compact(e.date)}T${hhmm(e.start)}`, `DTEND:${compact(e.date)}T${hhmm(e.end)}`];
  return [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Jindel Bakers//Reminders//EN", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
    `UID:${e.uid}@meethautsav`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "")}`,
    ...when, e.yearly ? "RRULE:FREQ=YEARLY" : "", `SUMMARY:${esc(e.title)}`, `DESCRIPTION:${esc(e.description)}`,
    "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${esc(e.title)}`, `TRIGGER:${e.alarm}`, "END:VALARM", "END:VEVENT", "END:VCALENDAR",
  ].filter(Boolean).join("\r\n") + "\r\n";
}

export function downloadIcs(filename: string, content: string) {
  const url = URL.createObjectURL(new Blob([content], { type: "text/calendar;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
