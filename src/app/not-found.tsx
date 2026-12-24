import type { Metadata } from "next";
import StatusPage from "@/components/StatusPage";

export const metadata: Metadata = {
  title: "Seite nicht gefunden | 7Mountain Poker",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <StatusPage />;
}
