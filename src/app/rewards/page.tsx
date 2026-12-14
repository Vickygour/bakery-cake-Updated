import type { Metadata } from "next";
import { RewardsView } from "@/components/rewards/RewardsView";
export const metadata: Metadata = { title: "Utsav Points", description: "Earn points on every order and redeem them on your next cake.", robots: { index: false } };
export default function Page() { return <RewardsView />; }
