import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { KelompokList } from "@/components/kelompok-list";
import { kelompokList, totalPeserta } from "@/lib/kelompok";

export const metadata: Metadata = {
  title: "Daftar Kelompok — LDKM FILKOM 2026",
  description:
    "Semua kelompok LDKM FILKOM 2026 dalam satu tabel: nomor, mentor, ketua, dan anggota.",
};

export default async function KelompokPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const params = await searchParams;
  const query = Array.isArray(params.q) ? params.q[0] : params.q;

  return (
    <div className="flex min-h-screen w-full flex-col bg-bg">
      <SiteNav activeLabel="Kelompok" />

      <main className="flex-1">
        <section className="bg-dark">
          <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8 px-5 pb-12 pt-8 sm:px-10 lg:flex-row lg:items-end lg:justify-between lg:gap-14 lg:px-20 lg:pb-[52px] lg:pt-2">
            <div className="flex flex-col items-start gap-[14px]">
              <div className="flex items-center gap-2">
                <Link
                  href="/#kelompok"
                  className="font-label text-[9px] text-on-dark-muted transition-colors hover:text-on-dark"
                >
                  KELOMPOK
                </Link>
                <ChevronRight
                  aria-hidden="true"
                  className="h-3 w-3 text-[#4E7059]"
                />
                <span className="font-label text-[9px] text-lime">
                  VERSI DAFTAR
                </span>
              </div>

              <h1 className="font-display text-[38px] font-semibold leading-[1.05] text-on-dark sm:text-[46px] lg:text-[58px]">
                Daftar kelompok.
              </h1>

              <p className="max-w-[520px] font-body text-[15px] leading-[1.7] text-on-dark-muted">
                Semua {kelompokList.length} kelompok dalam satu tabel. Buat kamu
                yang lebih suka scan baris daripada buka kartu satu-satu.
              </p>
            </div>

            <div className="flex w-full flex-col gap-[6px] rounded-[4px] bg-card-dark p-[18px_20px] outline outline-2 outline-line-dark [outline-offset:-1px] lg:w-[300px] lg:shrink-0">
              <p className="font-label text-[8px] text-on-dark-muted">
                TOTAL PESERTA
              </p>
              <p className="font-display text-[28px] font-semibold leading-tight text-lime">
                {totalPeserta} orang
              </p>
              <p className="font-body text-[12px] leading-[1.6] text-on-dark-muted">
                {kelompokList.length} kelompok · 7 anggota · 1 mentor per
                kelompok
              </p>
            </div>
          </div>
        </section>

        <section className="bg-bg">
          <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-4 px-5 pb-14 pt-9 sm:px-10 lg:px-20 lg:pb-[56px]">
            <KelompokList key={query ?? ""} initialQuery={query ?? ""} />

            <p className="font-body text-[12.5px] text-muted">
              Nama peserta masih data sementara. Perubahan resmi cuma lewat
              Notice Board.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
