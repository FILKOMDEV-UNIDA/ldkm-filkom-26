import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Backpack, Check, Info } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import {
  barangBawaan,
  barangBawaanGroups,
  tipsBarangBawaan,
} from "@/lib/barang-bawaan";

export const metadata: Metadata = {
  title: "Barang Bawaan — LDKM FILKOM 2026",
  description:
    "Checklist barang bawaan LDKM FILKOM 2026: pakaian, perlengkapan pribadi, dan pendukung kegiatan selama dua hari di camp.",
};

export default function BarangBawaanPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-bg">
      <SiteNav activeLabel="Barang Bawaan" />

      <main className="flex-1">
        <section className="px-5 pb-10 pt-14 sm:px-10 lg:px-20">
          <div className="mx-auto flex w-full max-w-[960px] flex-col items-start gap-4">
            <span className="rounded-[2px] bg-chip px-[10px] py-[6px] font-label text-[9px] text-forest">
              BARANG BAWAAN
            </span>
            <h1 className="max-w-[720px] font-display text-[38px] font-semibold leading-[1.15] text-ink sm:text-[46px] sm:leading-[53px]">
              Bawa ini, jangan sampai ketinggalan.
            </h1>
            <p className="max-w-[640px] font-body text-[15px] leading-[26px] text-muted">
              {barangBawaan.length} item wajib selama dua hari kegiatan. Cek
              semuanya sebelum berangkat supaya nggak ada yang tertinggal di
              rumah.
            </p>
            <div className="flex items-center gap-2 font-body text-[13px] font-semibold text-forest">
              <Backpack aria-hidden="true" className="h-[15px] w-[15px]" />
              {barangBawaan.length} item &middot; 3 kategori
            </div>
          </div>
        </section>

        <section className="px-5 pb-6 pt-2 sm:px-10 lg:px-20">
          <div className="mx-auto flex w-full max-w-[960px] flex-col gap-[18px]">
            {barangBawaanGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-[4px] bg-surface p-6 shadow-card outline outline-2 outline-line [outline-offset:-1px]"
              >
                <h2 className="font-label text-[9px] text-forest">
                  {group.title}
                </h2>
                <ul className="mt-4 grid gap-x-8 gap-y-[10px] sm:grid-cols-2">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] bg-chip">
                        <Check
                          aria-hidden="true"
                          className="h-[13px] w-[13px] text-forest"
                        />
                      </span>
                      <span className="font-body text-[14px] text-ink">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="px-5 py-6 sm:px-10 lg:px-20">
          <div className="mx-auto w-full max-w-[960px]">
            <div className="rounded-[4px] bg-dark p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[3px] bg-card-dark">
                  <Info aria-hidden="true" className="h-[17px] w-[17px] text-lime" />
                </span>
                <h2 className="font-display text-[22px] font-semibold text-on-dark sm:text-[26px]">
                  Catatan sebelum berangkat
                </h2>
              </div>
              <ul className="mt-4 flex flex-col gap-[10px]">
                {tipsBarangBawaan.map((tip) => (
                  <li
                    key={tip}
                    className="flex items-start gap-3 font-body text-[13px] leading-[21px] text-on-dark-muted"
                  >
                    <span className="mt-[7px] h-[6px] w-[6px] shrink-0 bg-lime" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="px-5 pb-20 pt-10 sm:px-10 lg:px-20">
          <div className="mx-auto w-full max-w-[960px]">
            <Link
              href="/"
              className="flex w-fit items-center gap-2 rounded-[3px] bg-lime px-[22px] py-[14px] font-body text-[14px] font-bold text-ink shadow-pixel transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <ArrowLeft aria-hidden="true" className="h-[15px] w-[15px]" />
              Kembali ke Beranda
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
