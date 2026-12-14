import type { Metadata } from "next";
import { BirthdaysView } from "@/components/birthdays/BirthdaysView";
export const metadata: Metadata = { title: "Birthday reminders", description: "Save birthdays, get calendar reminders and schedule cakes in advance.", robots: { index: false } };
export default function Page() { return <BirthdaysView />; }
