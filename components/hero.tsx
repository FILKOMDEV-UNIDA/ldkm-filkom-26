import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { Countdown } from "@/components/countdown";
import { HeroDiorama } from "@/components/hero-diorama";

export function Hero() {
  return (
    <section className="flex w-full flex-1 flex-col justify-center gap-10 bg-dark px-5 pb-12 pt-6 sm:gap-[44px] sm:px-10 sm:pb-16 sm:pt-8 lg:px-20">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-10 xl:flex-row xl:gap-10 2xl:gap-14">
        <div className="flex w-full flex-col items-start gap-6 sm:gap-[26px] xl:flex-1">
          <div className="flex w-fit max-w-full items-center gap-2 rounded-[3px] bg-card-dark px-3 py-2 outline outline-1 outline-line-dark [outline-offset:-0.5px]">
            <span className="h-2 w-2 shrink-0 bg-lime" />
            <span className="font-label text-[12px] text-on-dark sm:text-[15px]">
              01—02 FEBRUARI 2027
            </span>
          </div>

          <h1 className="font-display text-[40px] font-semibold leading-[1.04] text-on-dark sm:text-[56px] sm:leading-[1.02] xl:text-[62px] 2xl:text-[70px]">
            <span className="block xl:whitespace-nowrap">Beyond Hesitation,</span>
            <span className="mt-2 block text-lime sm:mt-[26px] xl:whitespace-nowrap">
              Into Action.
            </span>
          </h1>

          <p className="max-w-[440px] font-body text-[15px] leading-[26px] text-on-dark-muted sm:text-[16px] sm:leading-[27px]">
           Latihan Dasar Kepemimpinan Mahasiswa FILKOM 2026
          </p>

          <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-[14px]">
            <Link
              href="#kelompok"
              className="flex items-center justify-center gap-2 rounded-[3px] bg-lime px-[22px] py-[14px] font-body text-[14px] font-bold text-ink shadow-pixel transition-transform hover:-translate-y-0.5 active:translate-y-0 sm:justify-start"
            >
              Cari Kelompokku
              <ArrowRight aria-hidden="true" className="h-[15px] w-[15px]" />
            </Link>
            <a
              href="/Surat%20Pemberitahuan%20Pembayaran%20LDKM%20dan%20Kaderisasi%20Filkom%20Angkatan%202026.pdf"
              download
              className="flex items-center justify-center gap-2 rounded-[3px] px-[22px] py-[14px] font-body text-[14px] font-semibold text-on-dark outline outline-2 outline-line-dark [outline-offset:-1px] transition-colors hover:bg-card-dark sm:justify-start"
            >
              Surat Pembayaran
              <Download aria-hidden="true" className="h-[15px] w-[15px]" />
            </a>
          </div>

          <Countdown />
        </div>

        <div className="w-full max-w-[520px] shrink-0 self-center xl:w-[420px] 2xl:w-[520px]">
          <HeroDiorama />
        </div>
      </div>
    </section>
  );
}
