import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = {
  title: "Lomba Debat — LDKM FILKOM 2026",
  description:
    "Ketentuan Lomba Debat LDKM FILKOM 2026 akan segera diumumkan.",
};

export default function LombaDebatPage() {
  return (
    <ComingSoon
      activeLabel="Lomba"
      title="Lomba Debat Segera Hadir"
      description="Ketentuan lengkap Lomba Debat LDKM FILKOM 2026 sedang disiapkan oleh panitia. Nantikan informasi mosi, alur, dan penilaiannya di sini."
    />
  );
}
