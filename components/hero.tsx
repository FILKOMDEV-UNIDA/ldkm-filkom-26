import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { Countdown } from "@/components/countdown";

export function Hero() {
  return (
    <section className="flex w-full flex-1 flex-col justify-center gap-[44px] bg-dark px-5 pb-16 pt-8 sm:px-10 lg:px-20">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-14 lg:flex-row">
        <div className="flex w-full flex-col items-start gap-[26px] lg:flex-1">
          <div className="flex w-fit items-center gap-2 rounded-[3px] bg-card-dark px-3 py-2 outline outline-1 outline-line-dark [outline-offset:-0.5px]">
            <span className="h-2 w-2 shrink-0 bg-lime" />
            <span className="font-label text-[13px] text-on-dark">
              01—02 FEBRUARI 2026
            </span>
          </div>

          <Countdown />

          <h1 className="font-display text-[52px] font-semibold leading-[1.02] text-on-dark sm:text-[64px] lg:text-[74px]">
            <span className="block lg:whitespace-nowrap">Beyond Hesitation,</span>
            <span className="mt-[26px] block text-lime lg:whitespace-nowrap">
              Into Action.
            </span>
          </h1>

          <p className="max-w-[440px] font-body text-[16px] leading-[27px] text-on-dark-muted">
           Latihan Dasar Kepemimpinan Mahasiswa 2026
          </p>

          <div className="flex flex-wrap items-center gap-[14px]">
            <Link
              href="#kelompok"
              className="flex items-center gap-2 rounded-[3px] bg-lime px-[22px] py-[14px] font-body text-[14px] font-bold text-ink shadow-pixel transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Cari Kelompokku
              <ArrowRight aria-hidden="true" className="h-[15px] w-[15px]" />
            </Link>
            <a
              href="/surat-izin.pdf"
              download
              className="flex items-center gap-2 rounded-[3px] px-[22px] py-[14px] font-body text-[14px] font-semibold text-on-dark outline outline-2 outline-line-dark [outline-offset:-1px] transition-colors hover:bg-card-dark"
            >
              Unduh Surat Izin
              <Download aria-hidden="true" className="h-[15px] w-[15px]" />
            </a>
          </div>
        </div>

        <div className="w-full shrink-0 lg:w-[520px]">
          <Image
            src="/diorama.svg"
            alt="Ilustrasi pixel camp Panorama Pangrango: tenda oranye, api unggun, dan dua pendaki di antara pegunungan."
            width={520}
            height={452}
            priority
            unoptimized
            className="h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}
