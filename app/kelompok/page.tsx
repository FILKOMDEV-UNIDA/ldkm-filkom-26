import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";

export default function KelompokPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-bg">
      <SiteNav />
      <main className="flex flex-1 items-center justify-center px-5 py-24">
        <div className="flex max-w-[560px] flex-col items-start gap-4">
          <span className="rounded-[2px] bg-chip px-[10px] py-[6px] font-label text-[9px] text-forest">
            KELOMPOK
          </span>
          <h1 className="font-display text-[40px] font-semibold leading-[1.15] text-ink">
            Halaman kelompok segera hadir.
          </h1>
          <p className="font-body text-[15px] leading-[26px] text-muted">
            Layar Kelompok Daftar sudah ada di desain dan akan diimplementasikan
            pada tahap berikutnya. Sementara itu, kamu bisa kembali ke Beranda.
          </p>
          <Link
            href="/"
            className="mt-2 flex items-center gap-2 rounded-[3px] bg-lime px-[22px] py-[14px] font-body text-[14px] font-bold text-ink shadow-pixel"
          >
            <ArrowLeft aria-hidden="true" className="h-[15px] w-[15px]" />
            Kembali ke Beranda
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
