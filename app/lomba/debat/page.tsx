import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = {
  title: "Lomba Debat — LDKM FILKOM 2026",
  description:
    "Ketentuan Lomba Debat LDKM FILKOM 2026 akan segera diumumkan.",
};

export default function LombaDebatPage() {
  return (
    <ComingSoon activeLabel="Lomba" />
  );
}
