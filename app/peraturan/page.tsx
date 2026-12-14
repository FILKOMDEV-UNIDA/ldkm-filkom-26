import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ScrollText, ShieldAlert } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";

const peraturan = [
  {
    no: "01",
    title: "Ketentuan umum",
    items: [
      "Peserta wajib mengikuti seluruh rangkaian kegiatan dari pembukaan sampai penutupan.",
      "Surat izin orang tua/wali sudah dikumpulkan ke ketua kelompok sebelum hari-H.",
      "Berangkat dan pulang bersama menggunakan transportasi yang disiapkan panitia.",
      "Menjaga nama baik almamater, peserta, dan panitia selama kegiatan berlangsung.",
      "Menjaga kebersihan serta ketertiban area camp dan lingkungan sekitar.",
    ],
  },
  {
    no: "02",
    title: "Atribut & perlengkapan",
    items: [
      "Nametag dan atribut kelompok dipakai selama kegiatan berlangsung.",
      "Pakaian mengikuti ketentuan tiap sesi, bawa pakaian ganti secukupnya.",
      "Barang bawaan lengkap sesuai checklist di halaman Barang Bawaan.",
    ],
  },
  {
    no: "03",
    title: "Selama kegiatan",
    items: [
      "Dilarang membawa senjata tajam, minuman keras, obat terlarang, rokok, dan vape.",
      "Dilarang keluar area camp tanpa izin mentor atau panitia.",
      "Izin meninggalkan sesi kegiatan harus lewat mentor kelompok masing-masing.",
      "Aktifkan notifikasi grup kelompok agar informasi panitia tidak terlewat.",
    ],
  },
  {
    no: "04",
    title: "Ketentuan lomba",
    items: [
      "Setiap kelompok wajib mengikuti tiga lomba: Website, Debat, dan Pentas Seni.",
      "Karya dan penampilan harus orisinal, tidak menyinggung SARA, dan bebas konten negatif.",
      "Keputusan dewan juri bersifat final dan tidak dapat diganggu gugat.",
    ],
  },
];

const sanksi = [
  "Pelanggaran ringan: teguran lisan dan pengurangan poin kelompok.",
  "Pelanggaran berat: pemanggilan peserta, laporan ke pihak fakultas, dan dikeluarkan dari kegiatan.",
  "Kerusakan fasilitas camp menjadi tanggung jawab pelaku.",
];

export default function PeraturanPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-bg">
      <SiteNav activeLabel="Peraturan" />

      <main className="flex-1">
        <section className="px-5 pb-10 pt-14 sm:px-10 lg:px-20">
          <div className="mx-auto flex w-full max-w-[960px] flex-col items-start gap-4">
            <span className="rounded-[2px] bg-chip px-[10px] py-[6px] font-label text-[9px] text-forest">
              PERATURAN
            </span>
            <h1 className="max-w-[720px] font-display text-[38px] font-semibold leading-[1.15] text-ink sm:text-[46px] sm:leading-[53px]">
              Aturan main selama kegiatan.
            </h1>
            <p className="max-w-[640px] font-body text-[15px] leading-[26px] text-muted">
              Dibaca sampai habis sebelum berangkat. Aturan ini dibuat supaya
              kegiatan dua hari berjalan aman, tertib, dan menyenangkan untuk
              semua peserta.
            </p>
            <div className="flex items-center gap-2 font-body text-[13px] font-semibold text-forest">
              <ScrollText aria-hidden="true" className="h-[15px] w-[15px]" />
              4 bagian &middot; berlaku untuk semua peserta
            </div>
          </div>
        </section>

        <section className="px-5 pb-6 pt-2 sm:px-10 lg:px-20">
          <div className="mx-auto grid w-full max-w-[960px] gap-[18px] lg:grid-cols-2">
            {peraturan.map(({ no, title, items }) => (
              <article
                key={no}
                className="flex flex-col gap-4 rounded-[4px] bg-surface p-6 shadow-card outline outline-2 outline-line [outline-offset:-1px]"
              >
                <div className="flex items-center gap-3 border-b border-line pb-4">
                  <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[3px] bg-dark font-label text-[11px] text-lime">
                    {no}
                  </span>
                  <h2 className="font-display text-[22px] font-semibold text-ink">
                    {title}
                  </h2>
                </div>
                <ul className="flex flex-col gap-[10px]">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 font-body text-[13px] leading-[21px] text-muted"
                    >
                      <span className="mt-[7px] h-[6px] w-[6px] shrink-0 bg-forest" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}

            <article className="flex flex-col gap-4 rounded-[4px] bg-dark p-6">
              <div className="flex items-center gap-3 border-b border-line-dark pb-4">
                <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[3px] bg-card-dark">
                  <ShieldAlert
                    aria-hidden="true"
                    className="h-[17px] w-[17px] text-lime"
                  />
                </span>
                <h2 className="font-display text-[22px] font-semibold text-on-dark">
                  Sanksi
                </h2>
              </div>
              <ul className="flex flex-col gap-[10px]">
                {sanksi.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 font-body text-[13px] leading-[21px] text-on-dark-muted"
                  >
                    <span className="mt-[7px] h-[6px] w-[6px] shrink-0 bg-lime" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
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
